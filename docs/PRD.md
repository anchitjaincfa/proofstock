# Proofstock Product Requirements

## Product thesis
Proofstock is a marketplace for licensable, human-shot stock footage with inspectable receipts. Its initial wedge is sustainable, local, and organic brands and agencies that need visual assets to support, rather than undermine, sourcing and impact claims.

This repository is a fictional product demonstration. Demo people, assets, prices, signatures, checks, and outcomes are not real verification.

## Goals
1. Let buyers discover footage by story, place, practice, creator, and license need.
2. Let creators attach original-file signals, attestations, releases, and contextual evidence.
3. Produce a portable Trust Receipt that clearly separates assertions, supplied evidence, automated checks, and human decisions.
4. Make uncertainty, missing evidence, redaction, and license boundaries obvious before purchase.
5. Support a complete demo journey: browse → inspect → save/cart → license → receipt.

## Non-goals
- Certifying environmental or social outcomes.
- Guaranteeing truth or eliminating fraud.
- Replacing legal, scientific, organic, fair-trade, or advertising review.
- Blockchain-based ownership, biometric identification, or surveillance.
- Training generative models on creator media without separate, explicit permission.

## Users and jobs
### Brand or agency buyer
Find distinctive footage; evaluate whether evidence is fit for a narrow claim; secure the appropriate license; export a defensible handoff package.

### Creator
Upload original footage; define what can accurately be claimed; protect sensitive location/personal data; supply releases; understand review status and earnings.

### Reviewer
Compare assertions with supplied evidence; record checks and limitations; request remediation; approve only publishable receipt fields.

### Administrator
Manage policy versions, disputes, takedowns, audit retention, reviewer access, and abuse signals.

## MVP requirements
- Searchable asset catalog, filters, asset detail, collections, creator profiles.
- Cart/checkout simulation and plain-language license selection.
- Trust Receipt with claim, evidence, source, check, status, limitations, policy version, and timestamps.
- Trust Studio checklist with explicit publish gate and privacy redaction.
- Review case timeline and remediation state.
- Demo fixtures consistently labeled fictional.
- Accessible keyboard navigation, semantic headings, visible focus, and reduced-motion-friendly behavior.
- Responsive layouts and meaningful loading, empty, error, and unavailable states.

## Receipt semantics
A claim is a scoped assertion. Evidence is an artifact supplied in support. A check is an operation performed. A decision is a reviewer conclusion under a named policy version. These must never be collapsed into a single “verified” badge.

Minimum receipt fields: receipt ID; asset ID; creator attestation; claim text/type/scope; evidence inventory and provenance; file digest/manifest results; rights state; reviewer decision and rationale; redactions; known limitations; issued/updated timestamps; policy version; revocation state.

## Publication rules
Publication is blocked when required rights are missing, a required review is incomplete, an integrity mismatch is unresolved, redaction requirements fail, the creator has not attested, or policy version is absent. Warning-level signals remain visible.

## Success measures
Buyer: asset-detail-to-license conversion, receipt-open rate, evidence-depth viewed, search success, refund/dispute rate. Creator: completion time, evidence completeness, review turnaround, approval rate, earnings. Trust: correction rate, revocation latency, substantiated dispute rate, false-confidence research score. Do not optimize a composite “trust score.”

## Future capabilities
Bulk ingest; agency workspaces; reviewer queues; reusable releases; policy-region mapping; export bundles; receipt verification API; signed receipt envelopes; partner certification links; asset lineage; similarity and misuse alerts; dispute portal; enterprise SSO/SCIM; retention controls; consented creator analytics; multilingual receipts.

## Acceptance criteria
- Every demo claim is explicitly fictional.
- A blocked checklist cannot publish.
- Buyers can distinguish creator assertion from Proofstock review.
- Sensitive exact location data is redacted in public views.
- License terms and receipt limitations are available before simulated checkout.
- Revoked or corrected receipts cannot appear current.
