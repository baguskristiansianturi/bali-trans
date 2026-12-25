# CMS v2 workspace

This is an isolated rebuild workspace. It is served under `/admin/v2/` by the existing Go static-file server and is included in the existing production container through `COPY admin/ /app/admin/`.

## Safety boundary
- Does not replace `/admin/` or modify the legacy CMS.
- Uses the existing same-origin `/api/v1/admin/login`, `/admin/me`, and `/admin/logout` endpoints.
- Does not create or reset Owner credentials or database records.
- Does not yet implement module data operations. Module screens are explicitly placeholders until their existing API contracts are connected and tested.

## Developer handoff
See [AI developer workflow](../../docs/development/AI_DEVELOPER_WORKFLOW.md).