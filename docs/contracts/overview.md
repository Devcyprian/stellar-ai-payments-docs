---
id: overview
title: Contracts Overview
sidebar_position: 0
---

# Contracts Overview

Three Soroban contracts, one shared types crate:

| Contract | Purpose |
|----------|---------|
| AgentEscrow | Hold and release payments with TTL |
| SponsoredFeeVault | Pool XLM for agent fee sponsorship |
| PaymentRouter | Split payments by basis points |

All contracts use the `shared` crate for `PaymentRecord`, `PaymentStatus`, and `Error` types.
