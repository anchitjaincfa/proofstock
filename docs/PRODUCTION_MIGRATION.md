# Production Migration

The current application is a fictional demo. Do not accept real evidence, payments, identity documents, or creator media until every launch gate below has an accountable owner and evidence of completion.

## Data and services
Replace fixtures with versioned database migrations and repositories; private object storage; upload quarantine/scanning; media processing workers; search indexing; payment/order provider; transactional email; durable audit events. Define residency, retention, backup, restore, RPO/RTO, and deletion behavior.

## Identity and authorization
Implement verified sign-in, secure session lifecycle, MFA for reviewers/admins, role and object authorization, team boundaries, invite controls, recovery, lockout/rate limits, and access review. Test cross-tenant IDOR and privilege escalation.

## Trust operations
Approve claim taxonomy and policy with domain/legal review. Recruit/train/calibrate reviewers. Set conflict-of-interest and escalation procedures. Build correction, revocation, appeal, reporting, takedown, licensee notification, and emergency safety workflows. Never auto-approve solely from an ML classifier.

## Security/privacy
Threat model; DPIA/privacy review as applicable; data inventory; vendor assessments/DPAs; encryption/key management; secrets rotation; CSP; dependency/code/secret/container scanning; penetration test; incident response/tabletop; security contact; vulnerability intake; log redaction; least-privilege production access.

## Legal/commercial
Jurisdiction-specific marketplace terms, privacy notice, creator agreement, buyer license, releases, refund policy, tax/payout flow, sanctions screening, IP complaint process, accessibility statement, insurance, claims-language review, record retention. This requires qualified counsel.

## Engineering gates
- CI: lint, typecheck, unit/integration/e2e, accessibility, build, dependency review.
- Preview/staging/production environment separation.
- Signed and repeatable deploy, migrations with rollback/forward plan.
- Feature flags and kill switches for publishing, checkout, uploads.
- Monitoring for availability, latency, job backlog, payment/webhook failures, auth anomalies, publication/revocation.
- Synthetic smoke flow and tested rollback.

## Rollout
Internal dogfood with synthetic data; invited creators; shadow/manual review; design-partner buyers; limited geography/categories; explicit beta labels; staged volume caps; daily incident/quality review. Expand only when safety, review, support, and reliability indicators hold.

## Launch checklist
No unresolved critical/high findings; backup restore passed; support and incident rotations staffed; reviewer SLA/capacity validated; accessibility audit remediated; privacy/terms live; reporting/takedown tested; receipt comprehension tested; payment/payout reconciliation passed; analytics consent verified; rollback exercised.
