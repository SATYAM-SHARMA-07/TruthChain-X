import { BrowserProvider, Contract } from "ethers";

export const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;

export const truthChainAbi = [
  "function registerPublisher()",
  "function registerUser()",
  "function submitNews(bytes32 newsHash,string category,string metadata)",
  "function castVote(uint256 newsId,bool isAuthentic)",
  "function submitExpertReview(uint256 newsId,uint256 confidenceScore)",
  "function reportFakeNews(uint256 newsId)",
  "function getNews(uint256 newsId) view returns ((uint256 newsId,string ipfsHash,address publisher,uint256 timestamp,uint256 trustScore,bool verified))",
  "function calculateTrustScore(uint256 newsId) view returns (uint256,uint256,uint256,uint256,uint256,uint8)",
  "function calculatePropagationRisk(uint256 newsId) view returns(uint256)",
  "function getVoteCount(uint256 newsId) view returns(uint256)",
  "function getExpertReviewCount(uint256 newsId) view returns(uint256)",
  "function hasRole(bytes32,address) view returns(bool)",
  "function PUBLISHER_ROLE() view returns(bytes32)",
  "function FACT_CHECKER_ROLE() view returns(bytes32)",
  "function EXPERT_ROLE() view returns(bytes32)",
  "function USER_ROLE() view returns(bytes32)"
];

export async function connectContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask is required.");
  }

  if (!contractAddress) {
    throw new Error("VITE_CONTRACT_ADDRESS is missing.");
  }

  const provider = new BrowserProvider(window.ethereum);

  await provider.send("eth_requestAccounts", []);

  const signer = await provider.getSigner();

  console.log("========== DEBUG ==========");
  console.log("Contract Address:", contractAddress);

  const code = await provider.getCode(contractAddress);

  console.log("Code:", code);

  const network = await provider.getNetwork();

  console.log("Chain ID:", network.chainId.toString());
  console.log("Wallet:", await signer.getAddress());

  const contract = new Contract(
    contractAddress,
    truthChainAbi,
    signer
  );
  console.log(contract.interface.fragments.map(f => f.name));

  return {
    address: await signer.getAddress(),
    contract,
  };
}

export const tierLabels = [
  "Fake",
  "Suspicious",
  "Uncertain",
  "Trustworthy",
  "Highly Trustworthy",
];

export async function getUserRole(contract, address) {
  console.log("========== ROLE TEST ==========");
  console.log("Checking wallet:", address);

  try {
    const publisher = await contract.PUBLISHER_ROLE();
    console.log("Publisher Role:", publisher);

    const factChecker = await contract.FACT_CHECKER_ROLE();
    console.log("Fact Checker Role:", factChecker);

    const expert = await contract.EXPERT_ROLE();
    console.log("Expert Role:", expert);

    const reader = await contract.USER_ROLE();
    console.log("Reader Role:", reader);

    if (await contract.hasRole(publisher, address)) {
      console.log("Role = publisher");
      return "publisher";
    }

    if (await contract.hasRole(factChecker, address)) {
      console.log("Role = fact-checker");
      return "fact-checker";
    }

    if (await contract.hasRole(expert, address)) {
      console.log("Role = expert");
      return "expert";
    }

    if (await contract.hasRole(reader, address)) {
      console.log("Role = reader");
      return "reader";
    }

    console.log("Role = guest");
    return "guest";
  } catch (err) {
    console.error("ROLE ERROR:", err);
    throw err;
  }
}