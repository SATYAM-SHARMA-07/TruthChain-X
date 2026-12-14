<h1 align="center">TruthChain-X</h1>

<h3 align="center">Decentralized Blockchain-Enabled Fake News Verification and Credibility Scoring Platform</h3>

<p align="center">
  <strong>Verify Information. Build Trust. Fight Misinformation.</strong>
</p>

<p align="center">
  A decentralized news verification platform combining Ethereum, community consensus,<br>
  expert validation, publisher reputation, IPFS, and AI-assisted trust analytics.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Blockchain-Ethereum-627EEA?style=for-the-badge&logo=ethereum&logoColor=white" alt="Ethereum">
  <img src="https://img.shields.io/badge/Smart%20Contracts-Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white" alt="Solidity">
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Storage-IPFS-65C2CB?style=for-the-badge&logo=ipfs&logoColor=white" alt="IPFS">
  <img src="https://img.shields.io/badge/Development-Hardhat-FFF100?style=for-the-badge&logoColor=black" alt="Hardhat">
</p>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [System Workflow](#system-workflow)
- [Core Modules](#core-modules)
- [Trust Score Engine](#trust-score-engine)
- [Publisher Reputation Model](#publisher-reputation-model)
- [Duplicate News Detection](#duplicate-news-detection)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Testing and Performance Analysis](#testing-and-performance-analysis)
- [Security Considerations](#security-considerations)
- [Future Enhancements](#future-enhancements)
- [Authors](#authors)
- [References](#references)

---

## About the Project

**TruthChain-X** is a decentralized blockchain-based platform designed to improve the credibility and transparency of digital news verification.

Misinformation, manipulated content, and fake news can spread rapidly through digital and social media. Traditional fact-checking systems often depend on centralized authorities, which can introduce delays, limited transparency, and single points of failure.

TruthChain-X addresses these challenges through a decentralized verification framework built on the **Ethereum blockchain**. It brings together publishers, fact-checkers, domain experts, and community participants to evaluate the credibility of submitted news articles.

It combines multiple verification mechanisms:

- Community-based consensus
- Expert validation
- Publisher reputation tracking
- AI-assisted confidence scoring
- Decentralized evidence storage using IPFS
- Blockchain-based verification records

The platform calculates an explainable **Trust Score** for every submitted article, so users can understand the factors behind its credibility assessment. Recording verification activity on-chain provides a transparent, tamper-evident audit trail.

---

## Problem Statement

Digital media has made information accessible to millions of people, but it has also increased the circulation of fake news and manipulated content. Traditional verification approaches face several challenges:

1. **Centralization:** Decisions may depend on a limited number of authorities.
2. **Lack of Transparency:** Users may not be able to examine how a decision was reached.
3. **Delayed Verification:** Manual fact-checking can take considerable time.
4. **Trust Issues:** The credibility of publishers and reviewers is difficult to evaluate.
5. **Data Integrity:** Verification records and evidence need reliable integrity protection.

TruthChain-X proposes a decentralized approach in which multiple participants contribute to verification and key records are maintained on Ethereum.

---

## Project Objectives

- Develop a decentralized misinformation verification platform using Ethereum and Solidity.
- Implement role-based access control for publishers, fact-checkers, domain experts, and administrators.
- Establish a transparent community voting and expert review mechanism.
- Design an explainable Trust Score Engine using multiple credibility indicators.
- Implement dynamic publisher reputation management.
- Integrate IPFS for decentralized storage of news content and evidence.
- Maintain a blockchain-based audit trail of verification activities.
- Detect duplicate news using cryptographic hashing.
- Provide appeal and reward mechanisms.
- Evaluate smart-contract functionality, code coverage, gas consumption, and security.

---

## Key Features

| Feature | Description |
| :--- | :--- |
| **Role-Based Registration** | Registration and permission management for participants. |
| **News Submission** | Publishers submit articles with metadata and IPFS references. |
| **Evidence Management** | Supporting documents and media are referenced through IPFS. |
| **Community Voting** | Participants contribute weighted votes. |
| **Expert Review** | Domain experts submit confidence scores and comments. |
| **AI Verification** | AI confidence scores can be submitted to the smart contract. |
| **Trust Score Engine** | Calculates credibility using four weighted components. |
| **Publisher Reputation** | Updates publisher credibility based on outcomes. |
| **Duplicate Detection** | Prevents duplicate submissions using Keccak-256 hashing. |
| **Final Verification** | Classifies news based on the calculated score. |
| **Appeal Management** | Allows verification decisions to be appealed. |
| **Reward Distribution** | Supports rewards for fact-checkers and domain experts. |
| **Blockchain Audit Trail** | Maintains traceable transactions and records. |

---

## System Architecture

TruthChain-X follows a modular decentralized application architecture. The frontend communicates with Ethereum smart contracts through MetaMask and Ethers.js, while IPFS handles off-chain content storage.

```mermaid
flowchart TB
    U["Platform Participants"] --> P["React.js Frontend"]
    P --> E["Ethers.js"]
    E --> W["MetaMask Wallet"]
    W --> B["Ethereum Blockchain"]

    B --> TC["TruthChain Smart Contract"]
    B --> TT["TruthToken ERC-20 Contract"]

    TC --> R["User Registration and Roles"]
    TC --> N["News Submission"]
    TC --> V["Community Voting"]
    TC --> X["Expert Review"]
    TC --> AI["AI Confidence Submission"]
    TC --> TS["Trust Score Engine"]
    TC --> REP["Publisher Reputation"]
    TC --> AR["Appeal and Rewards"]

    N --> IPFS["IPFS Storage"]
    IPFS --> EV["News Articles and Evidence"]

    EXT["External AI Verification Service"] --> AI

    TS --> OUT["Final Verification Result"]
    OUT --> BC["Blockchain Verification Record"]
```

### Architecture Layers

| Layer | Components and Responsibilities |
| :--- | :--- |
| **Presentation** | React.js dashboards, news submission and verification pages, wallet connection. |
| **Wallet and Integration** | MetaMask for connectivity and signing; Ethers.js for contract interaction. |
| **Blockchain** | Solidity contracts for access control, voting, reviews, scoring, reputation, and history. |
| **Decentralized Storage** | IPFS for news content and evidence, referenced on-chain by content identifiers. |
| **AI Verification** | External component that generates a confidence score, recorded on-chain. |

---

## System Workflow

```mermaid
flowchart TD
    A([Start]) --> B["User Registration"]
    B --> C["Assign User Role"]
    C --> D["Publisher Submits News"]
    D --> E["Upload Content and Evidence to IPFS"]
    E --> F["Store Metadata and IPFS Reference on Ethereum"]
    F --> G["Community Voting"]
    G --> H["Expert Review"]
    H --> I["AI Confidence Evaluation"]
    I --> J["Calculate Trust Score"]
    J --> K{"Trust Score >= 70?"}
    K -->|Yes| L["Verified Classification"]
    K -->|No| M["Rejected Classification"]
    L --> N["Update Publisher Reputation"]
    M --> N
    N --> O["Record Result on Blockchain"]
    O --> P["Appeal or Reward Process"]
    P --> Q([End])
```

### Workflow Explanation

1. **User Registration:** Participants register with their Ethereum wallet addresses and receive role-based permissions.
2. **News Submission:** A publisher submits an article with its title, category, and IPFS reference.
3. **Evidence Upload:** Supporting evidence is stored on IPFS, with its reference recorded on-chain.
4. **Community Voting:** Authorized participants evaluate the article and cast weighted votes.
5. **Expert Review:** Domain experts submit confidence scores and remarks.
6. **AI Verification:** An external component provides an AI confidence score.
7. **Trust Score Calculation:** The smart contract combines the four components.
8. **Final Verification:** The score determines the article's classification.
9. **Reputation Update:** The publisher's reputation is adjusted.
10. **Blockchain Recording:** The result and associated records remain traceable on Ethereum.

---

## Core Modules

### 1. User Registration Module

Manages participants and their roles: **Publisher**, **Fact Checker**, **Domain Expert**, and **Administrator**. Each participant is identified by an Ethereum wallet address, and role-based access control determines permitted operations.

### 2. News Submission Module

Allows registered publishers to submit news articles, including:

- News title
- IPFS content reference
- News category
- Publisher wallet address
- Submission metadata

Cryptographic hashing is used to identify duplicate submissions.

### 3. Evidence Management Module

Associates supporting evidence with submitted news. IPFS stores the content, while the blockchain maintains references and verification records.

### 4. Community Voting Module

Enables authorized participants to vote on submitted news. Vote weights depend on participant role and reputation.

### 5. Expert Review Module

Domain experts provide confidence scores, review comments, and domain-specific assessments. Expert opinions contribute **30%** of the Trust Score.

### 6. AI Verification Module

Submits an AI confidence score to the smart contract through the designated verification mechanism.

### 7. Trust Score Engine

Combines the four verification components into a final credibility score from 0 to 100.

### 8. Reputation Management Module

Updates publisher reputation, kept within 0–100, based on the verification outcome.

### 9. Appeal and Reward Module

Lets publishers appeal outcomes and supports administrator-controlled rewards for fact-checkers and domain experts.

---

## Trust Score Engine

The engine evaluates submitted news using four credibility indicators.

| Verification Component | Weight |
| :--- | :---: |
| Community Consensus | 30% |
| Expert Review | 30% |
| Publisher Reputation | 20% |
| AI Confidence | 20% |
| **Total** | **100%** |

### Formula

```text
TS = (30C + 30E + 20R + 20A) / 100
```

| Symbol | Meaning (each on a 0–100 scale) |
| :---: | :--- |
| **TS** | Final Trust Score |
| **C** | Community Voting Score |
| **E** | Expert Review Score |
| **R** | Publisher Reputation Score |
| **A** | AI Confidence Score |

### Community Voting Score

```text
C = (Σ Positive Vote Weights / Σ Total Vote Weights) × 100
```

### Vote Weight Model

| Role | Weight Formula |
| :--- | :--- |
| Expert | `W = 6 + Reputation / 20` |
| Fact Checker | `W = 4 + Reputation / 25` |
| Publisher | `W = 2 + Reputation / 30` |

### Expert Review Score

```text
E = Σ Confidence Values / Number of Reviews
```

Each confidence value ranges from 0 to 100.

### Trust Classification

| Trust Score | Classification |
| :---: | :--- |
| 90–100 | Highly Trustworthy |
| 75–89 | Trustworthy |
| 60–74 | Uncertain |
| 40–59 | Suspicious |
| Below 40 | Fake |

These labels are the platform's credibility assessment, not an independent guarantee of factual accuracy.

---

## Publisher Reputation Model

After final verification, the publisher's reputation is adjusted according to the Trust Score.

| Condition | Reputation Update |
| :---: | :---: |
| TS ≥ 70 | Old Score + 2 |
| TS < 70 | Old Score − 3 |

The reputation score is restricted to the range 0–100.

---

## Duplicate News Detection

TruthChain-X uses the Keccak-256 hashing algorithm to detect duplicate submissions:

```text
H = Keccak256(Title, IPFSHash, Publisher)
```

| Input | Description |
| :--- | :--- |
| **Title** | Submitted news title |
| **IPFSHash** | Associated content reference |
| **Publisher** | Publisher's wallet address |

If the generated hash already exists, the submission is rejected.

---

## Technology Stack

| Category | Technologies |
| :--- | :--- |
| Frontend | React.js, JavaScript |
| Styling | CSS / Tailwind CSS |
| Smart Contracts | Solidity |
| Blockchain | Ethereum |
| Development Framework | Hardhat |
| Blockchain Testing | Ganache, Remix IDE |
| Wallet Integration | MetaMask |
| Blockchain Interaction | Ethers.js |
| Decentralized Storage | IPFS |
| Token Standard | ERC-20 |
| Smart Contract Libraries | OpenZeppelin |
| Unit Testing | Mocha, Chai |
| Code Coverage | Solidity Coverage |
| Gas Analysis | Hardhat Gas Reporter |
| Static Security Analysis | Slither |

---

## Project Structure

```text
TruthChain-X/
│
├── contracts/
│   ├── TruthChain.sol
│   └── TruthToken.sol
│
├── scripts/
│   └── deploy.js
│
├── test/
│   └── TruthChain.test.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
│
├── ai-service/
│   ├── server.js
│   └── package.json
│
├── hardhat.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MetaMask browser extension
- Hardhat development environment
- IPFS Desktop or a compatible IPFS node (for local IPFS storage)

### 1. Clone the Repository

```bash
git clone https://github.com/SATYAM-SHARMA-07/TruthChain-X.git
cd TruthChain-X
```

### 2. Install Dependencies

Run from the project root:

```bash
npm install
(cd frontend && npm install)
(cd ai-service && npm install)
```

### 3. Compile Smart Contracts

```bash
npx hardhat compile
```

### 4. Run the Local Blockchain

Start a Hardhat node (or use Ganache) and keep it running:

```bash
npx hardhat node
```

### 5. Deploy Smart Contracts

In a new terminal, from the project root:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

Note the deployed contract address.

### 6. Configure Environment Variables

Create a local environment file for the frontend, for example:

```env
VITE_CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
VITE_AI_SERVICE_URL=http://localhost:8787
```

### 7. Start the Frontend

```bash
cd frontend
npm run dev
```

Open the local URL shown in the terminal.

### 8. Connect MetaMask

| Setting | Value |
| :--- | :--- |
| Network Name | Hardhat Localhost |
| RPC URL | `http://127.0.0.1:8545` |
| Chain ID | `31337` |
| Currency Symbol | ETH |

Use only development accounts and test funds.

---

## Testing and Performance Analysis

### Unit Testing

The project report documents **36 test cases** written with Mocha and Chai, covering news submission, community voting, expert verification, AI confidence submission, trust-score calculation, appeals, rewards, access control, and verification workflows.

| Metric | Reported Result |
| :--- | :---: |
| Total Test Cases | 36 |
| Passed | 36 |
| Failed | 0 |
| Pass Rate | 100% |

### Code Coverage

Measured with Solidity Coverage.

| Coverage Metric | Result |
| :--- | :---: |
| Statement Coverage | 82.35% |
| Branch Coverage | 56.90% |
| Function Coverage | 88.24% |
| Line Coverage | 81.42% |

### Gas Consumption Analysis

Hardhat Gas Reporter was used to identify expensive operations and optimization opportunities.

### Static Security Analysis

Slither reported warnings primarily about timestamp comparisons and state variables that could be declared constant. Static analysis does not prove the contracts are free from vulnerabilities.

---

## Security Considerations

- Role-based access control
- Wallet-based participant identification
- Cryptographic duplicate detection
- Blockchain transaction validation
- Smart-contract events and verification records
- Controlled access to privileged operations
- Separate storage of large content and blockchain metadata

Blockchain immutability does not guarantee that submitted information is true or that contract logic is free from flaws. The project needs adversarial testing and an independent audit before use with real assets or production users.

---

## Future Enhancements

- Trained machine-learning model for misinformation detection
- Deepfake and manipulated-media detection
- Integration with trusted fact-checking organizations and news sources
- Stronger Sybil resistance for community voting
- Enhanced reviewer reputation and incentives
- Decentralized identity integration
- DAO-based governance
- Zero-knowledge verification mechanisms
- Cross-platform misinformation analysis
- Deployment on a public Ethereum-compatible network

---

## Authors

- **Satyam Sharma**
- **Arshika Singh**

A collaborative project combining blockchain, decentralized storage, community participation, and explainable credibility assessment to address digital misinformation.

---

## References

1. Nakamoto, S. (2008). *Bitcoin: A Peer-to-Peer Electronic Cash System.*
2. Wood, G. (2014). *Ethereum: A Secure Decentralised Generalised Transaction Ledger.*
3. Buterin, V. (2014). *Ethereum: A Next-Generation Smart Contract and Decentralized Application Platform.*
4. [Solidity Documentation](https://docs.soliditylang.org/)
5. [Ethereum Developer Documentation](https://ethereum.org/en/developers/docs/)
6. [IPFS Documentation](https://docs.ipfs.tech/)
7. [Hardhat Documentation](https://hardhat.org/docs)
8. [OpenZeppelin Documentation](https://docs.openzeppelin.com/contracts/)
9. [React Documentation](https://react.dev/)
10. [Ethers.js Documentation](https://docs.ethers.org/)
11. [MetaMask Developer Documentation](https://docs.metamask.io/)
12. Shu, K., et al. (2017). *Fake News Detection on Social Media: A Data Mining Perspective.* ACM SIGKDD Explorations Newsletter.
13. Allcott, H. & Gentzkow, M. (2017). *Social Media and Fake News in the 2016 Election.* Journal of Economic Perspectives.
14. Jin, Z., et al. (2017). *Novel Visual and Statistical Image Features for Microblogs News Verification.* IEEE Transactions on Multimedia.

---

### TruthChain-X

**Verify Information. Build Trust. Fight Misinformation.**

Built with Ethereum, Solidity, React, and IPFS.
