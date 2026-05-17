---
id: contribution-guide
title: Stellar Wave Contribution Guide
---

# Stellar Wave 5 Contribution Guide

## Overview

This project is part of **Stellar Wave 5** — a community contribution sprint for the Stellar ecosystem.

## How to contribute

1. Pick an issue labeled `wave5`
2. Branch from `develop`: `git checkout -b feat/your-feature develop`
3. Write code + tests
4. Open a PR targeting `develop`
5. Request review from `@Devcyprian`

## Commit format (Conventional Commits)

```
feat(scope): short description
fix(scope): short description
chore(deps): bump package
docs(scope): update readme
test(scope): add coverage
```

## Rules

- No direct pushes to `main`
- Squash merge only
- All CI checks must pass before merge
- CODEOWNERS must approve
