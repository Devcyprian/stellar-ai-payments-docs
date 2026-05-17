---
id: langchain
title: LangChain Integration
---

# LangChain Integration

```typescript
import { createStellarPaymentTool, createBalanceCheckTool } from '@stellar-ai-payments/adapters';

const payTool = createStellarPaymentTool(async ({ destination, amount }) => {
  // sign and submit transaction
  return { success: true, txHash: 'abc123' };
});

const balanceTool = createBalanceCheckTool(async (publicKey) => {
  return '42.5000000';
});

// Add to your LangChain agent's tools array
const tools = [payTool, balanceTool];
```

## Advanced: safeExecutor

Wrap your executor to catch errors gracefully:

```typescript
import { safeExecutor, createStellarPaymentTool } from '@stellar-ai-payments/adapters';

const payTool = createStellarPaymentTool(safeExecutor(async ({ destination, amount }) => {
  // may throw — safeExecutor catches and returns { success: false }
  return { success: true, txHash: 'abc' };
}));
```
