---
id: claude
title: Claude Integration
---

# Claude Tool Use

```typescript
import Anthropic from '@anthropic-ai/sdk';
import { stellarTools, dispatchClaudeToolUse } from '@stellar-ai-payments/adapters';

const anthropic = new Anthropic();
const response = await anthropic.messages.create({
  model: 'claude-3-5-sonnet-20241022',
  max_tokens: 1024,
  tools: stellarTools,
  messages: [{ role: 'user', content: 'Check my Stellar balance' }],
});

for (const block of response.content) {
  if (block.type === 'tool_use') {
    const result = await dispatchClaudeToolUse(block.id, block.name, block.input as Record<string, unknown>, {
      stellar_get_balance: async ({ publicKey }) => `Balance: 10 XLM`,
    });
  }
}
```

## Streaming

For streaming responses, process `tool_use` blocks as they arrive in the stream and dispatch each one immediately.
