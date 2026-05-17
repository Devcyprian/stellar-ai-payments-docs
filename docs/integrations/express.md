---
id: express
title: Express Middleware
---

# Express Middleware

Gate any Express route behind an x402 payment:

```typescript
import express from 'express';
import { paymentGate } from '@stellar-ai-payments/adapters';

const app = express();

app.get('/api/premium', paymentGate({
  amount: '1000000',   // 0.1 XLM in stroops
  asset: 'XLM',
  destination: 'G...',
  verifyProof: async (proof) => {
    // decode base64, verify txHash on Horizon
    return true;
  },
}), (req, res) => {
  res.json({ data: 'premium content' });
});
```

Clients without a valid `X-Payment-Proof` header receive `402` with `X-Payment-Details`.

## Production Notes

- Always use HTTPS — payment proofs must not be intercepted
- Implement real on-chain proof verification in `verifyProof`
- Consider rate-limiting payment-gated endpoints
