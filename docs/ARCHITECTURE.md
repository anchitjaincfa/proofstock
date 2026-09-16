# Architecture

## Overview
Proofstock is designed as a Next.js application with server-rendered discovery pages, client islands for interaction, typed domain contracts, deterministic fictional fixtures, and replaceable service boundaries.

```text
Browser → Next.js routes → domain services → policy/review engine
                         ↘ catalog/search adapter
                         ↘ commerce/license adapter
                         ↘ receipt/evidence store
                         ↘ audit/event sink
```

The demo uses in-repository fixtures. Production adapters must preserve the same contracts while adding authorization, durable storage, object storage, background jobs, observability, and payment infrastructure.

## Domains
- Catalog: Asset, Creator, Collection, tags, technical metadata.
- Trust: Claim, EvidenceItem, checks, decisions, TrustReceiptData, redactions, revocations.
- Commerce: License, cart, order, price, territory, permitted use.
- Identity: buyer, creator, reviewer, admin roles.
- Review: case, assignment, timeline, remediation, SLA.
- Analytics: consent-aware product events without raw private evidence.

## Boundaries
Pages consume typed view models and never infer “verification” from missing data. Trust receipt rendering is shared across author and published modes. Policy evaluation returns structured blockers/warnings, not prose-only results. Commerce snapshots license and receipt identifiers at purchase time. Audit records are append-only; corrections create a new version.

## Proposed production stack
Next.js/TypeScript; PostgreSQL with row-level authorization enforced in the service layer; S3-compatible private object storage with malware scanning and signed URLs; queue workers for media/transcode/manifest checks; Stripe for payment; OpenTelemetry-compatible traces; managed secrets/KMS. Vendor choices are replaceable.

## Data integrity
Media objects are immutable and content-addressed. Digest algorithms are versioned. Evidence has an origin, subject, capture time, ingest time, sensitivity, visibility, and retention policy. Receipt versions reference immutable evidence versions. Public receipt IDs are opaque. Audit logs exclude secrets and private document content.

## Security model
Server components perform privileged reads. Client state is untrusted. Every mutation requires authentication, role and ownership checks, object-level authorization, schema validation, idempotency, rate limiting, and audit emission. Private media URLs are short-lived and purpose-scoped.

## Reliability
Receipt publication is transactional: decision, public projection, and audit event succeed together. Long-running checks are idempotent jobs with bounded retry/dead-letter handling. Search indexes and analytics are derived systems and may be rebuilt. Recovery objectives must be set before launch.

## Testing pyramid
Unit: policy gates, license rules, redaction, serializers. Contract: adapters and receipt schema. Integration: authz, persistence, publish transaction, checkout webhook. E2E: browse-to-license and creator-to-review. Security: object-level access, upload abuse, injection, signed URL expiry. Accessibility and visual regression run on core routes.

## Deployment
Preview deployments use fictional fixtures and conspicuous banners. Production deploys require migrations, policy version registration, smoke tests, rollback artifacts, and observability checks. See `PRODUCTION_MIGRATION.md`.
