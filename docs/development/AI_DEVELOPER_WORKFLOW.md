# BDM Trans — Permanent Development Workflow

## Source of truth
- Git repository: `baguskristiansianturi/bali-trans`
- Production branch: `main`
- CMS rebuild branch: `rebuild/admin-cms-foundation`
- All source changes, decisions, tests, and handoffs must be committed here. Never make an untracked production-only edit.

## How the connected developer works
The connected GitHub integration is the code workspace: it can read repository files, create branches, commit changes, open pull requests, and inspect CI results while the repository connection remains authorized. Continue work from this repository and its documented branches; do not create a new disconnected copy or require the Owner to send source files again.

Access is governed by the Owner's GitHub connection and repository permissions. It is not an independent permanent credential owned by the assistant. If that connection is revoked or loses repository access, the Owner must reconnect/authorize it in ChatGPT. Never request a password, personal access token, or secret in chat.

## Branch and review policy
1. Work in a feature branch, never directly in `main` for CMS rebuild changes.
2. Run syntax, backend, and browser tests before proposing merge.
3. Open a pull request to `main`; review changed files and CI before merge.
4. Keep the legacy CMS and production data intact until the replacement has passed acceptance tests.
5. Record each change and verified result in the PR and handoff notes.

## Deployment
Railway is the production runtime. The current ChatGPT Railway connection has previously returned an insufficient-role error (Viewer). GitHub source access does not grant Railway deployment rights.

A GitHub Actions manual deploy workflow is provided at `.github/workflows/deploy-railway.yml`. It requires Owner-managed GitHub Actions secrets:
- `RAILWAY_TOKEN`: a Railway project token with deploy rights for the intended service/environment.
- `RAILWAY_SERVICE_ID`: existing production service ID.
- `RAILWAY_ENVIRONMENT_ID`: existing production environment ID.

Set these in GitHub repository Settings → Secrets and variables → Actions → New repository secret. Do not commit them or paste them into chat. The workflow is manual-only and does not deploy on every push. It builds/deploys the checked-out ref using the existing Railway service configuration. CI must pass before a production deploy is requested.

The existing Railway service must keep its current build context at repository root and Dockerfile path `backend/Dockerfile`. Confirm those values in Railway before enabling production deployment. Do not create a new paid service or database as part of this setup.

## Validation
- Go tests, vet, and container build: `backend-ci.yml`.
- CMS v2 JavaScript syntax: included in backend CI.
- CMS browser acceptance: login, refresh, navigation across all modules, mobile sidebar, idle/session expiry, logout, and direct deep-link reload. A successful build is not proof these behaviours work.
- Verify the deployed `/admin/v2/` URL and API health after deployment. Never claim deployment succeeded without checking the live response.

## Secrets and data safety
Never print credentials, session cookies, customer records, or database contents in CI logs. Never reset production data or Owner accounts as a shortcut. Use staging for destructive migration tests; production migrations must be additive and reviewed.

## Embedded BDM AI Developer

The CMS includes an Owner-session authenticated AI Developer endpoint at `POST /api/v1/admin/assistant/chat`.
It uses the OpenAI Responses API. Configure `OPENAI_API_KEY` server-side; `OPENAI_MODEL` is optional.
The API key is never sent to the browser.

The agent tool runtime:
- calls existing admin API routes using the current Owner session;
- reads repository files on the development branch;
- commits code changes only to `rebuild/*` or `ai/*` branches;
- dispatches backend CI through GitHub Actions.

Preferred: configure a GitHub App installation using server-side `GITHUB_APP_ID`, `GITHUB_INSTALLATION_ID`, and `GITHUB_APP_PRIVATE_KEY`. The runtime mints short-lived installation tokens automatically; grant the app Contents: read/write and Actions: write on this repository only. A fine-grained `GITHUB_TOKEN` with the same permissions is supported as a fallback, but it must be rotated before expiry.
Set `AI_DEVELOPER_BRANCH=rebuild/admin-cms-foundation` (default). Never set it to `main`.
Conversation response IDs are stored per Owner in Postgres. Tool calls are written to `admin_ai_audit`.
The runtime does not expose secrets, Owner passwords, or session cookies to the model.

This establishes the embedded developer runtime; production deployment tooling and any external GS integrations must be connected as separate, audited tools before they are advertised as available.
