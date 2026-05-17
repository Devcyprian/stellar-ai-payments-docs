# stellar-ai-payments-docs

[![CI](https://github.com/Devcyprian/stellar-ai-payments-docs/actions/workflows/ci.yml/badge.svg)](https://github.com/Devcyprian/stellar-ai-payments-docs/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Stellar Wave](https://img.shields.io/badge/Stellar-Wave%205-7b2d8b)](https://communityfund.stellar.org)
[![Docusaurus](https://img.shields.io/badge/Built%20with-Docusaurus%203-green)](https://docusaurus.io)

> **Comprehensive documentation site for the Stellar AI Payments ecosystem — covering the x402 protocol, MPP, Soroban contracts, AI framework integrations, and the Stellar Wave 5 contribution guide.**

---

## Why This Matters for the Stellar Ecosystem

Developer documentation is the single highest-leverage investment for ecosystem growth. Without clear, structured docs, even the best infrastructure goes unused. This site provides:

- **Getting started in under 5 minutes** — from zero to a funded testnet account making x402 payments
- **Protocol explainers** — x402, MPP, session keys, and fee sponsorship explained with diagrams and code
- **Full contract reference** — every function, parameter, error code, and example for all 3 Soroban contracts
- **Integration tutorials** — copy-paste examples for LangChain, OpenAI, Claude, and Express
- **Stellar Wave contribution guide** — everything a new contributor needs to participate in Wave 5 via Drips

This repo is the documentation layer of the `stellar-ai-payments` monorepo ecosystem and is designed to be deployed to GitHub Pages and kept in sync with the SDK, contracts, and adapters packages.

---

## Site Structure

```
stellar-ai-payments-docs/
├── docs/
│   ├── getting-started/
│   │   ├── intro.md            # What is Stellar AI Payments, architecture overview
│   │   ├── installation.md     # npm install, Rust setup, .env config, troubleshooting
│   │   ├── quickstart.md       # Fund account → session key → gate Express route
│   │   ├── faq.md              # Mainnet vs testnet, fee sponsorship, x402 explained
│   │   ├── glossary.md         # x402, MPP, session key, fee bump, Soroban, BPS, stroop
│   │   └── architecture.md     # Full stack diagram: adapters → SDK → contracts → Stellar
│   ├── protocol/
│   │   ├── overview.md         # Four protocol layers and how they compose
│   │   ├── x402.md             # HTTP 402 flow diagram, headers, SDK usage
│   │   ├── mpp.md              # Atomic splits, usage, limits
│   │   ├── session-keys.md     # Create, validate, revoke, extend, security notes
│   │   └── fee-sponsorship.md  # Fee-bump envelope, SponsoredFeeVault, limits
│   ├── contracts/
│   │   ├── overview.md         # Three contracts + shared types summary table
│   │   ├── agent-escrow.md     # Full function reference, error codes
│   │   ├── sponsored-fee-vault.md  # Full function reference
│   │   ├── payment-router.md   # BPS routing, full function reference, example
│   │   └── shared-types.md     # PaymentRecord, PaymentStatus, Error codes table
│   ├── integrations/
│   │   ├── overview.md         # Adapter comparison table
│   │   ├── langchain.md        # Tool creation, safeExecutor advanced usage
│   │   ├── openai.md           # Function calling, full dispatcher example
│   │   ├── claude.md           # Tool use, streaming note
│   │   └── express.md          # paymentGate, production notes
│   └── wave/
│       ├── overview.md         # Stellar Wave 5 goals and context
│       ├── contribution-guide.md  # How to contribute, issue labels, commit format
│       ├── branch-model.md     # Branch table, flow diagram
│       ├── pr-checklist.md     # Pre-PR checklist
│       ├── roadmap.md          # v0.1 → v0.2 → v0.3 planned features
│       └── rewards.md          # Wave 5 rewards eligibility
├── src/
│   └── css/custom.css          # Stellar purple theme
├── .github/
│   ├── workflows/ci.yml        # npm ci → docusaurus build
│   ├── CODEOWNERS
│   └── ISSUE_TEMPLATE/stellar_wave_task.md
├── docusaurus.config.js        # Site config, navbar, footer, SEO metadata
├── sidebars.js                 # Full sidebar with all 25+ pages
├── package.json                # Docusaurus 3.4.0
├── CONTRIBUTING.md
├── SECURITY.md
├── CHANGELOG.md
└── LICENSE                     # MIT
```

---

## Local Development

### Prerequisites

- Node.js ≥ 18

### Setup

```bash
git clone https://github.com/Devcyprian/stellar-ai-payments-docs.git
cd stellar-ai-payments-docs
npm install
```

### Run dev server

```bash
npm start
# Opens http://localhost:3000/stellar-ai-payments-docs/
```

### Build for production

```bash
npm run build
# Output in build/
```

### Serve production build locally

```bash
npm run serve
```

---

## Documentation Coverage

| Section | Pages | Status |
|---------|-------|--------|
| Getting Started | 6 | ✅ Complete |
| Protocol | 5 | ✅ Complete |
| Contracts | 5 | ✅ Complete |
| Integrations | 5 | ✅ Complete |
| Stellar Wave | 6 | ✅ Complete |
| **Total** | **27** | ✅ |

---

## Stellar Ecosystem Alignment

This documentation site covers the full Stellar AI Payments stack and directly references official SDF resources:

| Topic | SDF Reference | Docs Page |
|-------|--------------|-----------|
| x402 protocol | [x402 on Stellar](https://stellar.org/x402) | `docs/protocol/x402.md` |
| MPP | [MPP on Stellar](https://developers.stellar.org/docs/build/agentic-payments/mpp) | `docs/protocol/mpp.md` |
| Soroban | [Soroban Docs](https://developers.stellar.org/docs/build/smart-contracts) | `docs/contracts/` |
| Fee Bump | [Fee Bump Transactions](https://developers.stellar.org/docs/learn/encyclopedia/transactions-specialized/fee-bump-transactions) | `docs/protocol/fee-sponsorship.md` |
| Agentic Payments | [Agentic Payments](https://developers.stellar.org/docs/build/agentic-payments) | `docs/protocol/overview.md` |
| SCF / Wave | [Stellar Community Fund](https://communityfund.stellar.org) | `docs/wave/` |

---

## Related Packages

| Package | Description |
|---------|-------------|
| [`stellar-ai-payments-sdk`](https://github.com/Devcyprian/stellar-ai-payments-sdk) | TypeScript SDK (x402, MPP, session keys, fee sponsorship) |
| [`stellar-ai-payments-contracts`](https://github.com/Devcyprian/stellar-ai-payments-contracts) | Rust/Soroban contracts |
| [`stellar-ai-payments-adapters`](https://github.com/Devcyprian/stellar-ai-payments-adapters) | LangChain, OpenAI, Claude, Express adapters |

---

## Contributing

This project participates in **Stellar Wave 5** via [Drips Wave](https://drips.network/wave). Issues labeled `wave5` are open for community contributors — documentation improvements, new tutorials, and translation are all welcome.

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch model, commit format, and PR checklist.

**Branch model:** all PRs target `develop` → squash merge → `main` for releases.

---

## License

MIT © 2026 [Devcyprian](https://github.com/Devcyprian)
