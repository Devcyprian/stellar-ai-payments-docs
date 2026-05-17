---
id: agent-escrow
title: AgentEscrow Contract
---

# AgentEscrow

Holds funds in escrow until released by the sender/admin, or refunded after TTL expiry.

## Functions

| Function | Description |
|----------|-------------|
| `initialize(admin)` | Set contract admin |
| `deposit(id, sender, recipient, asset, amount, ttl)` | Lock funds in escrow |
| `release(id, caller)` | Release to recipient (sender or admin only) |
| `refund(id)` | Refund to sender after TTL expires |
| `get_payment(id)` | Read a payment record |

## Errors

| Code | Meaning |
|------|---------|
| `NotFound` | Payment ID doesn't exist |
| `Unauthorized` | Caller not permitted |
| `AlreadyExists` | Duplicate payment ID |
| `InvalidAmount` | Amount ≤ 0 |
