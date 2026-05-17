---
id: session-keys
title: Session Keys
---

# Session Keys

Session keys are short-lived Stellar keypairs with scoped permissions for AI agents.

## Create a session key

```typescript
import { SessionKeyManager } from '@stellar-ai-payments/sdk';

const mgr = new SessionKeyManager();
const key = mgr.create({
  ttlSeconds: 300,
  maxAmountPerTx: '5',
  allowedDestinations: ['GDEST1', 'GDEST2'],
  label: 'my-agent',
});
```

## Validate before signing

```typescript
const { valid, reason } = mgr.validate(key.id, destination, amount);
if (!valid) throw new Error(reason);
```

## Revoke

```typescript
mgr.revoke(key.id);
mgr.pruneExpired(); // clean up all expired keys
```

## Security Notes

- Store session keys in memory only — never persist secret keys to disk
- Use the shortest TTL that satisfies your use case
- Revoke keys immediately after use when possible
