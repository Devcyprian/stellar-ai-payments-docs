---
id: openai
title: OpenAI Integration
---

# OpenAI Function Calling

```typescript
import OpenAI from 'openai';
import { stellarTools, dispatchToolCall } from '@stellar-ai-payments/adapters';

const openai = new OpenAI();
const response = await openai.chat.completions.create({
  model: 'gpt-4o',
  tools: stellarTools,
  messages: [{ role: 'user', content: 'Send 1 XLM to GDEST...' }],
});

// Handle tool calls
for (const call of response.choices[0].message.tool_calls ?? []) {
  const result = await dispatchToolCall(
    call.id,
    call.function.name,
    JSON.parse(call.function.arguments),
    {
      stellar_send_payment: async (args) => `Sent ${args.amount} XLM`,
      stellar_get_balance: async (args) => `Balance: 42 XLM`,
    }
  );
}
```

## Full Dispatcher Example

```typescript
const result = await dispatchToolCall(
  call.id,
  call.function.name,
  JSON.parse(call.function.arguments),
  {
    stellar_send_payment: async ({ destination, amount }) => {
      // submit tx
      return `Sent ${amount} XLM to ${destination}`;
    },
    stellar_get_balance: async ({ publicKey }) => {
      return `Balance: 42 XLM`;
    },
  }
);
```
