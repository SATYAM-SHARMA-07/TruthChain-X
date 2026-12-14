# TruthChain-X

TruthChain-X is a local Ethereum development build for explainable fake-news verification. It records article ownership, votes, expert reviews, evidence commitments, reputation changes and final trust scores on-chain. Full article and media files stay off-chain.

## Stack and design choices

- Solidity `^0.8.20`, Hardhat, Mocha and Chai
- OpenZeppelin `AccessControl` and an ERC-20 reward token, `TruthToken (TRUTH)`
- React/Vite, Ethers v6, MetaMask and Tailwind CSS
- A small Express service supplies a clearly labelled **mock** AI confidence score
- **IPFS choice:** this build uses a local IPFS node. Put article/media bytes in IPFS (for example with Kubo Desktop or `ipfs add`) and enter the resulting CID in the publisher form. No provider API key is needed. If switching to a hosted provider such as web3.storage, add that provider's API token only to a local environment file; never put it in the contract or browser bundle.

> The AI endpoint is a deterministic placeholder, not an ML model and not a fact verdict. An administrator/oracle must write its returned 0–100 score with `setAIConfidence(newsId, score)` before finalization. Until then the contract transparently uses a neutral score of 50.

## Local setup

Requires Node.js 20+ and MetaMask.

```powershell
npm.cmd install
npm.cmd run compile
npm.cmd test
```

In separate terminals, start the local blockchain and deploy:

```powershell
npm.cmd run node
npm.cmd run deploy
```

Copy the printed TruthChain address into `frontend/.env.local`:

```dotenv
VITE_CONTRACT_ADDRESS=0xYourDeployedTruthChainAddress
VITE_AI_SERVICE_URL=http://localhost:8787
```

Then install and start both local applications:

```powershell
cd ai-service
npm.cmd install
npm.cmd run dev
```

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open the Vite URL, add Hardhat Localhost (`http://127.0.0.1:8545`, chain ID `31337`) to MetaMask, and import one of the accounts printed by `npm run node`.

## Roles and a happy path

`registerPublisher()` is open. `registerUser()` is open for readers. The deployer/admin approves privileged wallets using `registerFactChecker(address)` and `registerExpert(address)`; these functions deliberately cannot self-assign roles.

For the default production-like local quorum, finalize only after 3 fact-checker votes, 1 expert review, and 10 total community votes. The admin can adjust this with `setQuorum` for a short demo. The same admin/oracle calls `setAIConfidence` using the score returned from `POST /api/ai-confidence`.

The end-to-end flow is: register publisher → upload content to IPFS → submit CID commitment → register users/reviewers → cast votes and expert review → oracle records mock AI confidence → admin finalizes → load the record in the Reader dashboard. The result is shown as a trust receipt with source, expert, community and AI components, tier stamp, and transaction footer.

## Trust score

`calculateTrustScore` returns every explainable input plus its final score and tier:

`25% source reputation + 25% expert consensus + 25% community agreement + 25% AI confidence`

The weights are stored on-chain and admin-adjustable, always totaling 100. Tier ranges are Highly Trustworthy (80–100), Trustworthy (60–79), Uncertain (40–59), Suspicious (20–39), and Fake (0–19). A future DAO could govern weights; this local build leaves it with the administrator.

## Tests

`test/TruthChain.test.js` contains the seven required Mocha/Chai cases: registration, duplicate rejection, voting access and duplicate protection, reputation changes, media mismatch handling, TRUTH rewards, and explainable trust-score results.
