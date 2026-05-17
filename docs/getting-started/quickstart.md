---
id: quickstart
title: Quickstart
sidebar_position: 3
---

# Quickstart

## 1. Generate a keypair and fund on testnet

```typescript
import { StellarAccountHelper } from '@stellar-ai-payments/sdk';

const helper = new StellarAccountHelper();
const { publicKey, secretKey } = StellarAccountHelper.generateKeypair();
await helper.fundTestnet(publicKey);
console.log('Balance:', await helper.getXlmBalance(publicKey));
```

## 2. Create a session key for your agent

```typescript
import { SessionKeyManager } from '@stellar-ai-payments/sdk';

const mgr = new SessionKeyManager();
const key = mgr.create({ ttlSeconds: 300, maxAmountPerTx: '5' });
console.log('Session key:', key.publicKey);
```

## 3. Gate an Express route with x402

```typescript
import express from 'express';
import { paymentGate } from '@stellar-ai-payments/adapters';

const app = express();
app.get('/api/data', paymentGate({
  amount: '1000000',
  asset: 'XLM',
  destination: 'G...',
  verifyProof: async (proof) => true, // implement real verification
}), (req, res) => res.json({ data: 'premium content' }));
```

## Testnet vs Mainnet

All examples use testnet by default. For mainnet:

```typescript
import { NETWORKS } from '@stellar-ai-payments/sdk';
const helper = new StellarAccountHelper(NETWORKS.MAINNET.horizonUrl);
```
