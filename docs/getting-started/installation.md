---
id: installation
title: Installation
sidebar_position: 2
---

# Installation

## SDK

```bash
npm install @stellar-ai-payments/sdk
```

## Adapters

```bash
npm install @stellar-ai-payments/adapters
```

## Contracts (Rust)

```bash
rustup target add wasm32-unknown-unknown
git clone https://github.com/Devcyprian/stellar-ai-payments-contracts
cd stellar-ai-payments-contracts
cargo test --all
```

## Environment

Copy `.env.example` and fill in your keys:

```bash
cp .env.example .env
```

```env
STELLAR_NETWORK=testnet
HORIZON_URL=https://horizon-testnet.stellar.org
AGENT_SECRET_KEY=S...
SPONSOR_SECRET_KEY=S...
```

## Troubleshooting

**`Cannot find module '@stellar/stellar-sdk'`**
Run `npm install @stellar/stellar-sdk` in your project.

**Rust WASM build fails**
Ensure `wasm32-unknown-unknown` target is installed: `rustup target add wasm32-unknown-unknown`
