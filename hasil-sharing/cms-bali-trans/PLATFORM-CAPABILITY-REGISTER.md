# Platform Capability Register — Bali Trans

> Purpose: evidence log for choosing a credible hosting/runtime platform. Do not treat a green deploy or a vendor marketing statement as proof that the full business system can safely run there. Last reviewed: 25 December 2026.

## Decision context

- Development backend: Go 1.23, PostgreSQL 17, Docker, standard SQL.
- Current transition runtime: Railway Free, Singapore.
- Current transition database: Neon Free, PostgreSQL 17, Singapore.
- Intended production target: Hostinger VPS when funding and owner approval are available.
- No paid plan, card, billing upgrade or new paid resource is authorized by this register.
- Railway/Neon Free are for development and non-critical test data only. Do not use them as the sole store for customer identities, payment records or operational bookings.

## Evidence status

| Capability | Railway Free transition | Neon Free transition | Hostinger VPS target |
|---|---|---|---|
| Go/Docker runtime | Existing Go API deployed successfully; one service/replica verified | Not applicable | Must be tested on the selected VPS plan |
| PostgreSQL | External DB connection works through app config; not a Railway-managed DB | PostgreSQL 17, Singapore, migrations 001–003 previously applied | Must install/manage PostgreSQL or approved container |
| Region / latency | Singapore region configured | Singapore region configured | Region and measured RTT to Bali must be evaluated before purchase |
| Sleep / cold start | Free service sleeps when idle and may stop when credits exhausted; not suitable for production SLA | Free compute has plan/usage limits and may suspend | Depends on VPS plan; no automatic sleep expected but must monitor |
| Persistent object storage | Not yet qualified for Media Library production | Not intended as media object storage | Must use separate object storage or a documented persistent-volume strategy |
| Background worker | Not implemented/qualified | Not a worker runtime | Must run a separate process/container or managed worker |
| Scheduled jobs | Not implemented/qualified | Database cron capability not assumed | Must configure and monitor scheduler/cron |
| Secrets | Runtime environment variables already used; access/rotation procedure needs audit | DB credentials used by app; rotation/branch recovery needs procedure | Secret files/environment injection and backup protection need design |
| Backups / restore | No proven off-platform backup/restore drill | No proven independent off-server restore drill | Must implement encrypted off-server backup and test restore |
| Logs / metrics / alerts | Basic platform logs available; retention/alert coverage not qualified | Database observability/retention limits need qualification | Must select monitoring, alerting and log retention |
| Deployment rollback | Existing deployment mechanism works; rollback drill not yet recorded | Schema rollback strategy must be tested separately | Must test image rollback plus forward-compatible DB migrations |
| Network / TLS / custom domain | API public domain and HTTPS verified | Private DB connection configured | Domain, TLS, reverse proxy, firewall and egress need setup |
| Cost predictability | Free credit model; service may sleep/stop; not a guaranteed zero-cost production SLA | Free plan limits; verify current quota and retention | Requires exact VPS and storage price quote before commitment |
| Data portability | Container image and source are portable | Standard PostgreSQL; dump/restore portability expected but not yet drill-proven | Docker/PostgreSQL dump and restore is the intended portability path |

## Mandatory qualification tests

Record date, environment, exact plan, commands/requests, measured results, limitations and evidence link for each test:

- [ ] Cold start, idle sleep, restart and service recovery.
- [ ] 24–72 hour uptime/availability observation under representative non-critical load.
- [ ] API p50/p95 latency and DB connection pool behavior.
- [ ] Concurrent booking/allocation race and transaction rollback.
- [ ] Database connection cap, statement timeout and pool exhaustion behavior.
- [ ] Worker process, retries, dead-letter handling and scheduled execution.
- [ ] Media upload, private document access, file size limits and durable storage.
- [ ] Encrypted backup to a different provider/location and restore to a clean isolated database.
- [ ] Full export of customer/catalogue/booking/finance records and validation of row counts/checksums.
- [ ] Deploy rollback with forward-compatible migrations.
- [ ] Secret rotation, least-privilege DB credentials and access log review.
- [ ] Cost estimate for expected requests, database storage/compute, egress, media and backup.
- [ ] Hostinger VPS installation test, TLS, firewall, PostgreSQL, object storage, worker, cron, monitoring and restore.
- [ ] Regional network latency from Bali and Singapore for app, database, storage and payment callbacks.

## Decision rule

A platform is production-qualified only when all mandatory tests have evidence, backup/restore is proven, recurring cost is understood and accepted, privacy/security requirements are met, and the owner explicitly approves the target. A successful deployment alone is not a qualification.

## Current conclusion

Railway + Neon prove that the current Go API can run and connect to PostgreSQL in a transition environment. They do **not** yet prove production uptime, complete business-system capacity, durable media storage, worker/scheduler reliability, backup recovery, finance/payment readiness or acceptable production cost. Hostinger VPS remains a candidate target, not a tested or purchased environment.


## Latest measured evidence — 25 December 2026

- [x] Railway Go API deployment `cb9e369f-a808-4d53-8afb-42ddc4a6e77c` for foundation schema: SUCCESS; health/readiness/public package HTTP verifiers passed.
- [x] Railway Go API deployment `cfa1f543-ddb8-4086-a101-693afe956809` for first CRM customer API: SUCCESS; unauthenticated customer endpoint returns expected 401 (verifier `48890a61-2423-4436-9f65-11759be17d66`).
- [x] Railway Go API deployment `49affa31-23f6-47dd-901c-cd3261ff3d5b` for canonical catalogue bridge: SUCCESS; `/readyz` 200 and public package API 200 (verifiers `0060e1a9-cbb3-4a2b-9037-cc28eafe4b3e`, `7189f2cf-926d-4953-84a2-c3f00fcd1701`).
- [x] Neon live state after bridge: migration ledger 4, 52 public tables; 1 legacy package, 1 canonical product, 2 draft rates; customers/vendors/bookings/invoices/payments remain 0.
- [!] These tests prove deployment and schema/API route behavior, not production SLA, CRM full CRUD through a live authenticated browser, worker/storage/backup, finance or payment processing.

- [!] Railway/Neon evidence is transition-stage validation only; no production SLA, media object storage, background worker reliability, backup restore drill, finance/payment processing or capacity qualification has been proven.


## Latest measured evidence — canonical catalogue API (25 December 2026)

- [x] Railway Go API deployment `a400416b-ba74-4489-a42e-0ef94fdda74d` SUCCESS on commit `436e9829dd7b3d7de0827f82af83102c34a1d09e`.
- [x] Verifier `2cd2083f-c48b-43fe-9005-b800b40bf295` VERIFIED: unauthenticated GET `/api/v1/admin/catalog/products` → 401 (expected session protection).
- [x] Verifier `09652967-4e21-4fbc-982b-c6037fd10ef8` VERIFIED: GET `/readyz` → 200.
- [x] CI `51648035220` and `51648237295` PASS including canonical product/rate lifecycle PostgreSQL integration tests, Go race, vet, build and Docker.
- [x] Live Neon remains clean: 1 canonical Bedugul product, 2 draft rates, 1 itinerary day/5 items, 6 FAQs; no test product, customer, vendor, booking, invoice or payment records.
- [!] These checks prove backend route protection, startup readiness, CI CRUD lifecycle and DB state—not authenticated browser workflows, public canonical publishing, media storage, production SLA or backup restore.


## Dashboard structure registry — measured deployment evidence (26 December 2026)

- [x] PR #62 backend CI run `51650884881` SUCCESS: PostgreSQL integration tests, Go race, vet, API build, OpenAPI YAML, admin JavaScript syntax and Docker build.
- [x] Railway deployment `f58dc28f-958d-4cd2-8512-2f0273744a91` SUCCESS for commit `653cc9778c83d07fbeacdbc8c24b058637a58651`.
- [x] Verifier `baec8f10-8b21-46fb-8ce5-9213ff967119` VERIFIED: unauthenticated dashboard structure endpoint returns 401, as required.
- [x] Verifier `d936e2e5-0635-4cb0-8b42-c3afe050f5ad` VERIFIED: API readiness returns 200.
- [!] These checks prove route protection and service readiness. The registry's full 15-module response is covered by backend unit tests; no authenticated browser inspection was performed. Domain services for schema-only/planned modules remain pending.
