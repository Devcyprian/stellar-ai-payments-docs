---
id: payment-router
title: PaymentRouter Contract
---

# PaymentRouter

Routes a single payment to multiple destinations using basis-point (BPS) splits. BPS values must sum to 10000 (100%).

## Functions

| Function | Description |
|----------|-------------|
| `initialize(admin)` | Set admin |
| `set_routes(caller, routes)` | Set routing table (BPS must sum to 10000) |
| `route(sender, asset, amount)` | Split and send payment |
| `get_routes()` | Read current routing table |

## Example

```rust
// 70% to dest1, 30% to dest2
set_routes(admin, vec![
    Route { destination: dest1, bps: 7000 },
    Route { destination: dest2, bps: 3000 },
]);
route(sender, xlm_asset, 10_000_0000000);
// dest1 receives 7_000_0000000, dest2 receives 3_000_0000000
```
