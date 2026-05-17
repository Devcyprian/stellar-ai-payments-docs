---
id: sponsored-fee-vault
title: SponsoredFeeVault Contract
---

# SponsoredFeeVault

Stores XLM for fee sponsorship. Admin registers agents with per-tx allowances.

## Functions

| Function | Description |
|----------|-------------|
| `initialize(admin)` | Set admin |
| `deposit(from, asset, amount)` | Add XLM to vault |
| `register_agent(caller, agent, allowance)` | Allow agent to deduct up to `allowance` stroops per tx |
| `deduct_fee(agent, asset, fee)` | Agent deducts fee from vault |
| `get_balance()` | Current vault balance |
