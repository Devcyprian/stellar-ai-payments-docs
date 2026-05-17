---
id: mpp
title: Multi-Party Payments
---

# Multi-Party Payments (MPP)

MPP lets you split a single payment across multiple Stellar accounts atomically.

## Usage

```typescript
import { buildMppTransaction } from '@stellar-ai-payments/sdk';
import { Keypair, Account } from '@stellar/stellar-sdk';

const result = buildMppTransaction({
  sourceKeypair: Keypair.fromSecret('S...'),
  sourceAccount: account,
  splits: [
    { destination: 'GDEST1', amount: '7' },
    { destination: 'GDEST2', amount: '3' },
  ],
});
// result.xdr — submit to Horizon
```

All splits are in one atomic transaction — either all succeed or all fail.

## Limits

- Max operations per transaction: 100 (Stellar protocol limit)
- Each split is one `payment` operation
- All splits must use the same source account
