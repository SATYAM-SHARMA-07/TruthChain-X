const { ethers } = require("hardhat");

async function main() {
  const TruthChain = await ethers.getContractFactory("TruthChain");
  const truthChain = await TruthChain.deploy();
  await truthChain.waitForDeployment();

  console.log("TruthChain deployed to:", await truthChain.getAddress());
  console.log("TRUTH token deployed to:", await truthChain.truthToken());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
