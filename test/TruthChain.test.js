const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TruthChain", function () {
  let chain, admin, publisher, factChecker, expert, reader, outsider;
  const hash = ethers.keccak256(ethers.toUtf8Bytes("A carefully sourced article"));

  beforeEach(async function () {
    [admin, publisher, factChecker, expert, reader, outsider] = await ethers.getSigners();
    const TruthChain = await ethers.getContractFactory("TruthChain");
    chain = await TruthChain.deploy();
    await chain.waitForDeployment();
    await chain.connect(publisher).registerPublisher();
    await chain.registerFactChecker(factChecker.address);
    await chain.registerExpert(expert.address);
    await chain.connect(reader).registerUser();
  });

  async function submit() {
    await chain.connect(publisher).submitNews(hash, "public-health", "ipfs://bafy-metadata");
  }

  async function happyPath() {
    await submit();
    await chain.setQuorum(1, 1, 1);
    await chain.connect(factChecker).castVote(1, true);
    await chain.connect(expert).submitExpertReview(1, 90);
    await chain.setAIConfidence(1, 90);
  }

  it("1. registers news and stores the approved fields", async function () {
    await submit();
    const article = await chain.getNews(1);
    expect(article.newsId).to.equal(1n);
    expect(article.ipfsHash).to.equal(hash);
    expect(article.publisher).to.equal(publisher.address);
    expect(article.trustScore).to.equal(0n);
    expect(article.verified).to.equal(false);
  });

  it("2. rejects duplicate submissions of the same news hash", async function () {
    await submit();
    await expect(chain.connect(publisher).submitNews(hash, "public-health", "second copy"))
      .to.be.revertedWith("News hash already submitted");
  });

  it("3. blocks duplicate votes and unregistered fact-checker votes", async function () {
    await submit();
    await chain.connect(factChecker).castVote(1, true);
    await expect(chain.connect(factChecker).castVote(1, false)).to.be.revertedWith("Duplicate vote");
    await expect(chain.connect(outsider).castVote(1, true)).to.be.revertedWith("Registered voter required");
  });

  it("4. updates publisher reputation after a verification outcome", async function () {
    await happyPath();
    await chain.finalizeVerification(1);
    const reputation = await chain.reputations(publisher.address);
    expect(reputation.verifiedNews).to.equal(1n);
    expect(reputation.fakeNews).to.equal(0n);
    expect(reputation.sourceScore).to.equal(100n);
  });

  it("5. flags a mismatched media/evidence hash", async function () {
    await submit();
    await chain.connect(publisher).uploadEvidence(1, "bafy-evidence-cid");
    expect(await chain.verifyMediaHash.staticCall(1, "different-cid")).to.equal(false);
    await chain.verifyMediaHash(1, "different-cid");
    expect(await chain.mediaTampered(1)).to.equal(true);
    expect(await chain.verifyMediaHash.staticCall(1, "bafy-evidence-cid")).to.equal(true);
  });

  it("6. mints the requested TRUTH reward to the verifier", async function () {
    const token = await ethers.getContractAt("TruthToken", await chain.truthToken());
    await chain.rewardVerifier(factChecker.address, ethers.parseUnits("25", 18));
    expect(await token.balanceOf(factChecker.address)).to.equal(ethers.parseUnits("25", 18));
  });

  it("7. returns the full trust-score breakdown and its tier", async function () {
    await submit();
    await chain.connect(reader).castVote(1, true);
    await chain.connect(expert).submitExpertReview(1, 60);
    await chain.setAIConfidence(1, 80);
    const result = await chain.calculateTrustScore(1);
    expect(result.sourceReputation).to.equal(50n);
    expect(result.expertConsensus).to.equal(60n);
    expect(result.communityAgreement).to.equal(100n);
    expect(result.aiScore).to.equal(80n);
    expect(result.finalScore).to.equal(72n);
    expect(result.tier).to.equal(3n); // Trustworthy
  });
});
