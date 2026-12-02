# shipment-api — end-to-end SDLC demo

A tiny shipment-tracking API that shows the full path from **code complete → production** on GitHub.

```
feature branch → Pull Request → CI checks → peer approval → merge
   → build image once (GHCR, tag = commit SHA)
   → Staging: canary rollout + E2E tests
   → Production: manual approval gate → canary (20% → analysis → 60% → 100%) → smoke test
   → GitHub Release with auto-generated notes
```

| Stage | Where | Gate |
|---|---|---|
| CI: lint, unit tests + 80% coverage, secret scan, dependency review, Docker build + E2E | `.github/workflows/ci.yml` | Required status checks (ruleset on `main`) |
| Code review | Pull request | 1 approval required, stale approvals dismissed |
| Build once, promote everywhere | `cd.yml` → `build` | — |
| Staging canary + E2E | `deploy.yml` (environment `staging`) | E2E must pass |
| Production canary | `deploy.yml` (environment `production`) | Required reviewer + automated canary analysis |
| Release | `cd.yml` → `release` | — |

Each deploy spins up an ephemeral Kubernetes (kind) cluster with **Argo Rollouts**, runs the current
stable version, then canaries the new one. The analysis (`k8s/rollout.yaml`) sends 40 requests to the
canary pods and aborts if errors > 1 or more than 4 requests exceed 300 ms. On abort, traffic
stays on the stable version automatically.

## Run locally
```bash
npm test                 # unit tests + coverage
npm start                # http://localhost:8080/api/shipments
BASE_URL=http://localhost:8080 npm run test:e2e
```
