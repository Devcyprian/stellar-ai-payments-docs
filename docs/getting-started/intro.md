---
id: intro
title: Introduction
sidebar_position: 1
---

# Stellar AI Payments

**Stellar AI Payments** is an open-source toolkit for building AI agents that can send, receive, and gate access with micropayments on the Stellar network.

## What's included

| Package | Description |
|---------|-------------|
| `@stellar-ai-payments/sdk` | TypeScript SDK — x402, MPP, session keys, fee sponsorship |
| `stellar-ai-payments-contracts` | Rust/Soroban contracts — AgentEscrow, SponsoredFeeVault, PaymentRouter |
| `@stellar-ai-payments/adapters` | LangChain, OpenAI, Claude, Express adapters |

## Architecture

```
AI Agent
  │
  ├── x402 Protocol ──► HTTP 402 payment-gated APIs
  ├── MPP ─────────────► Multi-party payment splits
  ├── Session Keys ────► Scoped, time-limited signing
  └── Fee Sponsorship ► Agent pays zero XLM for fees
         │
         ▼
    Stellar Network (Testnet / Mainnet)
         │
    Soroban Contracts
    ├── AgentEscrow
    ├── SponsoredFeeVault
    └── PaymentRouter
```

## Quick Links

- [Installation](installation)
- [Quickstart](quickstart)
- [x402 Protocol](../protocol/x402)
- [Contract Reference](../contracts/overview)
- [Wave 5 Guide](../wave/contribution-guide)
