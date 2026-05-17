---
id: shared-types
title: Shared Types
sidebar_position: 4
---

# Shared Types

The `shared` crate provides common types used across all contracts.

## PaymentRecord

| Field | Type | Description |
|-------|------|-------------|
| id | String | Unique payment identifier |
| sender | Address | Payer account |
| recipient | Address | Payee account |
| amount | i128 | Amount in asset units |
| asset | Address | Token contract address |
| status | PaymentStatus | Current state |
| created_at | u64 | Unix timestamp |
| expires_at | u64 | Expiry timestamp |

## PaymentStatus

`Pending` → `Released` or `Refunded` or `Expired`

## Error Codes

| Code | Value | Meaning |
|------|-------|---------|
| NotFound | 1 | Record doesn't exist |
| Unauthorized | 2 | Caller not permitted |
| AlreadyExists | 3 | Duplicate ID |
| Expired | 4 | TTL exceeded |
| InsufficientFunds | 5 | Balance too low |
| InvalidAmount | 6 | Amount ≤ 0 |
