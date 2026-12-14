// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "./TruthToken.sol";

contract TruthChain is AccessControl {
    bytes32 public constant PUBLISHER_ROLE = keccak256("PUBLISHER_ROLE");
    bytes32 public constant FACT_CHECKER_ROLE = keccak256("FACT_CHECKER_ROLE");
    bytes32 public constant EXPERT_ROLE = keccak256("EXPERT_ROLE");
    bytes32 public constant USER_ROLE = keccak256("USER_ROLE");
    bytes32 public constant ORACLE_ROLE = keccak256("ORACLE_ROLE");

    // Struct field names intentionally match the approved project specification.
    struct News {
        uint newsId;
        string ipfsHash;
        address publisher;
        uint timestamp;
        uint trustScore;
        bool verified;
    }

    struct Reputation {
        uint sourceScore;
        uint verifiedNews;
        uint fakeNews;
    }

    struct Vote {
        address voter;
        bool isAuthentic;
    }

    struct ExpertReview {
        address expert;
        uint confidenceScore;
    }

    enum TrustTier { Fake, Suspicious, Uncertain, Trustworthy, HighlyTrustworthy }

    TruthToken public immutable truthToken;
    uint public nextNewsId = 1;
    uint public sourceWeight = 25;
    uint public expertWeight = 25;
    uint public communityWeight = 25;
    uint public aiWeight = 25;
    uint public requiredFactCheckerVotes = 3;
    uint public requiredExpertReviews = 1;
    uint public requiredCommunityVotes = 10;

    mapping(uint => News) private newsItems;
    mapping(bytes32 => bool) public submittedNewsHashes;
    mapping(uint => bytes32) private canonicalNewsHashes;
    mapping(uint => string) public categories;
    mapping(uint => string) public metadata;
    mapping(uint => string[]) private evidence;
    mapping(uint => Vote[]) private votes;
    mapping(uint => ExpertReview[]) private expertReviews;
    mapping(uint => mapping(address => bool)) public hasVoted;
    mapping(uint => mapping(address => bool)) public hasReviewed;
    mapping(uint => uint) public factCheckerVoteCount;
    mapping(uint => uint) public reportCount;
    mapping(uint => bool) public appealed;
    mapping(uint => bool) public mediaTampered;
    mapping(uint => uint) public aiConfidence;
    mapping(uint => bool) public aiConfidenceSet;
    mapping(address => Reputation) public reputations;
    mapping(address => uint) public publisherReports;

    event PublisherRegistered(address indexed publisher);
    event FactCheckerRegistered(address indexed factChecker);
    event ExpertRegistered(address indexed expert);
    event NewsSubmitted(uint indexed newsId, bytes32 indexed newsHash, address indexed publisher);
    event VoteCast(uint indexed newsId, address indexed voter, bool isAuthentic);
    event ExpertReviewSubmitted(uint indexed newsId, address indexed expert, uint confidenceScore);
    event NewsReported(uint indexed newsId, address indexed reporter);
    event VerificationFinalized(uint indexed newsId, uint trustScore, TrustTier tier);
    event AppealResolved(uint indexed newsId, uint trustScore, TrustTier tier);
    event AIConfidenceUpdated(uint indexed newsId, uint score);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ORACLE_ROLE, msg.sender);
        truthToken = new TruthToken(address(this));
    }

    modifier newsExists(uint newsId) {
        require(newsId > 0 && newsId < nextNewsId, "News does not exist");
        _;
    }

    // 1. Open onboarding for publishers. Publishers are also ordinary readers.
    function registerPublisher() external {
        _grantRole(PUBLISHER_ROLE, msg.sender);
        _grantRole(USER_ROLE, msg.sender);
        if (reputations[msg.sender].sourceScore == 0) reputations[msg.sender].sourceScore = 50;
        emit PublisherRegistered(msg.sender);
    }

    // 2. Administrator approval is deliberate: applicants cannot grant this role to themselves.
    function registerFactChecker(address account) external onlyRole(DEFAULT_ADMIN_ROLE) {
        _grantRole(FACT_CHECKER_ROLE, account);
        _grantRole(USER_ROLE, account);
        emit FactCheckerRegistered(account);
    }

    function registerExpert(address account) external onlyRole(DEFAULT_ADMIN_ROLE) {
        _grantRole(EXPERT_ROLE, account);
        _grantRole(USER_ROLE, account);
        emit ExpertRegistered(account);
    }

    function registerUser() external {
        _grantRole(USER_ROLE, msg.sender);
    }

    // 3. The bytes32 hash is a content commitment; its hex representation is retained as ipfsHash.
    function submitNews(bytes32 newsHash, string calldata category, string calldata metadata_) external onlyRole(PUBLISHER_ROLE) {
        require(!submittedNewsHashes[newsHash], "News hash already submitted");
        uint newsId = nextNewsId++;
        submittedNewsHashes[newsHash] = true;
        canonicalNewsHashes[newsId] = newsHash;
        newsItems[newsId] = News(newsId, _toHex(newsHash), msg.sender, block.timestamp, 0, false);
        categories[newsId] = category;
        metadata[newsId] = metadata_;
        emit NewsSubmitted(newsId, newsHash, msg.sender);
    }

    // 4. Evidence is retained as an IPFS/media hash, not uploaded to chain.
    function uploadEvidence(uint newsId, string calldata evidenceHash) external newsExists(newsId) {
        require(msg.sender == newsItems[newsId].publisher || hasRole(FACT_CHECKER_ROLE, msg.sender) || hasRole(EXPERT_ROLE, msg.sender), "Not allowed to add evidence");
        evidence[newsId].push(evidenceHash);
    }

    // 5. Registered readers and fact checkers can vote; publishers cannot vote on their own items.
    function castVote(uint newsId, bool isAuthentic) external newsExists(newsId) {
        require(hasRole(USER_ROLE, msg.sender) || hasRole(FACT_CHECKER_ROLE, msg.sender), "Registered voter required");
        require(msg.sender != newsItems[newsId].publisher, "Publisher cannot vote on own news");
        require(!hasVoted[newsId][msg.sender], "Duplicate vote");
        require(!hasReviewed[newsId][msg.sender], "Expert cannot also vote");
        hasVoted[newsId][msg.sender] = true;
        votes[newsId].push(Vote(msg.sender, isAuthentic));
        if (hasRole(FACT_CHECKER_ROLE, msg.sender)) factCheckerVoteCount[newsId]++;
        emit VoteCast(newsId, msg.sender, isAuthentic);
    }

    // 6. Scores are expressed on the same 0-100 confidence scale as AI confidence.
    function submitExpertReview(uint newsId, uint confidenceScore) external onlyRole(EXPERT_ROLE) newsExists(newsId) {
        require(msg.sender != newsItems[newsId].publisher, "Publisher cannot review own news");
        require(confidenceScore <= 100, "Score must be 0-100");
        require(!hasReviewed[newsId][msg.sender], "Duplicate expert review");
        require(!hasVoted[newsId][msg.sender], "Voter cannot also review");
        hasReviewed[newsId][msg.sender] = true;
        expertReviews[newsId].push(ExpertReview(msg.sender, confidenceScore));
        emit ExpertReviewSubmitted(newsId, msg.sender, confidenceScore);
    }

    // 7. Explainable calculation: every component is returned so clients never need to infer a verdict.
    function calculateTrustScore(uint newsId) public view newsExists(newsId) returns (
        uint sourceReputation, uint expertConsensus, uint communityAgreement, uint aiScore, uint finalScore, TrustTier tier
    ) {
        sourceReputation = reputations[newsItems[newsId].publisher].sourceScore;
        expertConsensus = _expertConsensus(newsId);
        communityAgreement = _communityAgreement(newsId);
        // ASSUMPTION: neutral 50 is used until the pluggable off-chain oracle supplies a score.
        aiScore = aiConfidenceSet[newsId] ? aiConfidence[newsId] : 50;
        finalScore = (sourceReputation * sourceWeight + expertConsensus * expertWeight + communityAgreement * communityWeight + aiScore * aiWeight) / 100;
        tier = _tierFor(finalScore);
    }

    // 8. Historical accuracy is adjusted by report volume; correction frequency is represented by upheld negative outcomes.
    function updateSourceReputation(address publisher) public {
        Reputation storage reputation = reputations[publisher];
        uint totalOutcomes = reputation.verifiedNews + reputation.fakeNews;
        if (totalOutcomes == 0) {
            reputation.sourceScore = 50;
            return;
        }
        uint historicalAccuracy = (reputation.verifiedNews * 100) / totalOutcomes;
        // ASSUMPTION: each on-chain complaint applies a 1 point penalty, capped at 100.
        uint complaintPenalty = publisherReports[publisher] > 100 ? 100 : publisherReports[publisher];
        reputation.sourceScore = historicalAccuracy > complaintPenalty ? historicalAccuracy - complaintPenalty : 0;
    }

    // 9. A mismatch is persisted for auditability. Deepfake detection itself belongs in an off-chain ML service.
    function verifyMediaHash(uint newsId, string calldata mediaHash) external newsExists(newsId) returns (bool matchesEvidence) {
        bytes32 mediaDigest = keccak256(bytes(mediaHash));
        string[] storage registeredEvidence = evidence[newsId];
        for (uint i = 0; i < registeredEvidence.length; i++) {
            if (keccak256(bytes(registeredEvidence[i])) == mediaDigest) return true;
        }
        mediaTampered[newsId] = true;
        return false;
    }

    // 10. The contract, rather than an EOA, is the sole TRUTH minter.
    function rewardVerifier(address verifier, uint amount) external onlyRole(DEFAULT_ADMIN_ROLE) {
        truthToken.mint(verifier, amount);
    }

    // 11. Reports can be made by any registered reader except the submission's publisher.
    function reportFakeNews(uint newsId) external newsExists(newsId) {
        require(hasRole(USER_ROLE, msg.sender) || hasRole(FACT_CHECKER_ROLE, msg.sender), "Registered user required");
        require(msg.sender != newsItems[newsId].publisher, "Publisher cannot report own news");
        reportCount[newsId]++;
        publisherReports[newsItems[newsId].publisher]++;
        emit NewsReported(newsId, msg.sender);
    }

    // 12. Only the original publisher can start an appeal.
    function appealDecision(uint newsId) external newsExists(newsId) {
        require(msg.sender == newsItems[newsId].publisher, "Only publisher may appeal");
        require(newsItems[newsId].verified, "Verification is not finalized");
        appealed[newsId] = true;
    }

    // An administrator resolves an appeal by rerunning the explainable calculation,
    // never by assigning a score manually.
    function resolveAppeal(uint newsId) external onlyRole(DEFAULT_ADMIN_ROLE) newsExists(newsId) {
        require(appealed[newsId], "No active appeal");
        (, , , , uint score, TrustTier tier) = calculateTrustScore(newsId);
        newsItems[newsId].trustScore = score;
        appealed[newsId] = false;
        emit AppealResolved(newsId, score, tier);
    }

    // 13. Quorum is configurable; the defaults are 3 fact-checkers, 1 expert and 10 total voters.
    function finalizeVerification(uint newsId) external onlyRole(DEFAULT_ADMIN_ROLE) newsExists(newsId) {
        require(!newsItems[newsId].verified, "Already finalized");
        require(factCheckerVoteCount[newsId] >= requiredFactCheckerVotes, "Fact-checker quorum not met");
        require(expertReviews[newsId].length >= requiredExpertReviews, "Expert quorum not met");
        require(votes[newsId].length >= requiredCommunityVotes, "Community quorum not met");
        (, , , , uint score, TrustTier tier) = calculateTrustScore(newsId);
        newsItems[newsId].trustScore = score;
        newsItems[newsId].verified = true;
        if (score >= 50) reputations[newsItems[newsId].publisher].verifiedNews++;
        else reputations[newsItems[newsId].publisher].fakeNews++;
        updateSourceReputation(newsItems[newsId].publisher);
        emit VerificationFinalized(newsId, score, tier);
    }

    // 14. Full stored audit data, including votes, reviews, submitted evidence, reports and appeal status.
    function getVerificationHistory(uint newsId) external view newsExists(newsId) returns (
        News memory item, Vote[] memory itemVotes, ExpertReview[] memory itemReviews, string[] memory itemEvidence, uint reports, bool isAppealed, bool isMediaTampered
    ) {
        return (newsItems[newsId], votes[newsId], expertReviews[newsId], evidence[newsId], reportCount[newsId], appealed[newsId], mediaTampered[newsId]);
    }

    // 15. ASSUMPTION: votes/hour, review delay and report volume proxy unavailable social-network propagation data.
    function calculatePropagationRisk(uint newsId) external view newsExists(newsId) returns (uint risk) {
        uint age = block.timestamp - newsItems[newsId].timestamp;
        uint voteVelocity = age == 0 ? votes[newsId].length * 100 : (votes[newsId].length * 3600 * 100) / age;
        if (voteVelocity > 100) voteVelocity = 100;
        uint verificationDelay = age > 86400 ? 100 : (age * 100) / 86400;
        uint reportSignal = reportCount[newsId] > 10 ? 100 : reportCount[newsId] * 10;
        risk = (voteVelocity * 40 + verificationDelay * 30 + reportSignal * 30) / 100;
    }

    function setAIConfidence(uint newsId, uint score) external onlyRole(ORACLE_ROLE) newsExists(newsId) {
        require(score <= 100, "Score must be 0-100");
        aiConfidence[newsId] = score;
        aiConfidenceSet[newsId] = true;
        emit AIConfidenceUpdated(newsId, score);
    }

    // ASSUMPTION: a future DAO may govern these weights; admins retain control for this local build.
    function setTrustWeights(uint source, uint expert, uint community, uint ai) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(source + expert + community + ai == 100, "Weights must total 100");
        sourceWeight = source; expertWeight = expert; communityWeight = community; aiWeight = ai;
    }

    function setQuorum(uint factCheckers, uint experts, uint community) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(factCheckers > 0 && experts > 0 && community > 0, "Quorum cannot be zero");
        requiredFactCheckerVotes = factCheckers;
        requiredExpertReviews = experts;
        requiredCommunityVotes = community;
    }

    function getNews(uint newsId) external view newsExists(newsId) returns (News memory) { return newsItems[newsId]; }
    function getEvidence(uint newsId) external view newsExists(newsId) returns (string[] memory) { return evidence[newsId]; }
    function getVoteCount(uint newsId) external view newsExists(newsId) returns (uint) { return votes[newsId].length; }
    function getExpertReviewCount(uint newsId) external view newsExists(newsId) returns (uint) { return expertReviews[newsId].length; }

    function _communityAgreement(uint newsId) private view returns (uint) {
        uint total = votes[newsId].length;
        if (total == 0) return 50;
        uint authentic;
        for (uint i = 0; i < total; i++) if (votes[newsId][i].isAuthentic) authentic++;
        return (authentic * 100) / total;
    }

    function _expertConsensus(uint newsId) private view returns (uint) {
        uint total = expertReviews[newsId].length;
        if (total == 0) return 50;
        uint sum;
        for (uint i = 0; i < total; i++) sum += expertReviews[newsId][i].confidenceScore;
        return sum / total;
    }

    function _tierFor(uint score) private pure returns (TrustTier) {
        if (score >= 80) return TrustTier.HighlyTrustworthy;
        if (score >= 60) return TrustTier.Trustworthy;
        if (score >= 40) return TrustTier.Uncertain;
        if (score >= 20) return TrustTier.Suspicious;
        return TrustTier.Fake;
    }

    function _toHex(bytes32 value) private pure returns (string memory) {
        bytes16 hexSymbols = "0123456789abcdef";
        bytes memory buffer = new bytes(66);
        buffer[0] = "0";
        buffer[1] = "x";
        for (uint i = 0; i < 32; i++) {
            buffer[2 + i * 2] = hexSymbols[uint8(value[i] >> 4)];
            buffer[3 + i * 2] = hexSymbols[uint8(value[i] & 0x0f)];
        }
        return string(buffer);
    }
}
