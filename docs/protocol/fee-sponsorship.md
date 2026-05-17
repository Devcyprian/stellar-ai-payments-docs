---
id: fee-sponsorship
title: Fee Sponsorship
---

# Fee Sponsorship

Fee sponsorship lets AI agents transact on Stellar without holding XLM for fees. A sponsor wraps the agent's transaction in a fee-bump envelope.

## SDK

```typescript
import { buildFeeBump, estimateFeeBump } from '@stellar-ai-payments/sdk';
import { Keypair } from '@stellar/stellar-sdk';

const result = buildFeeBump({
  sponsorKeypair: Keypair.fromSecret('S_SPONSOR...'),
  innerTxXdr: agentSignedTxXdr,
  baseFee: '200',
});
// submit result.xdr to Horizon
```

## On-chain: SponsoredFeeVault

The `SponsoredFeeVault` Soroban contract stores XLM and lets registered agents deduct fees up to their per-tx allowance.

See [SponsoredFeeVault contract reference](../contracts/sponsored-fee-vault).

## Limits

- Fee-bump base fee must be ≥ inner transaction base fee
- Sponsor account must have sufficient XLM for fees
- One fee-bump per inner transaction
