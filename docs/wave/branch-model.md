---
id: branch-model
title: Branch Model
---

# Branch Model

| Branch | Purpose |
|--------|---------|
| `main` | Production releases only |
| `develop` | Integration — all PRs target here |
| `feat/*` | New features |
| `fix/*` | Bug fixes |
| `chore/*` | Maintenance, deps |
| `docs/*` | Documentation only |

## Flow

```
feat/my-feature ──► develop ──► main
```
