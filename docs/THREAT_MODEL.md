# Threat Model

## Scope and assets
Protect creator media, identity and location; buyer/order data; evidence documents; receipt integrity; license terms; reviewer decisions; credentials; audit history; and marketplace reputation.

## Actors
Dishonest uploader, abusive buyer, compromised account, malicious insider, scraping competitor, payment fraudster, supply-chain attacker, and well-intentioned staff making unsafe claims.

## Threats and controls
| Threat | Example | Primary controls |
|---|---|---|
| Fabricated provenance | Edited metadata or forged release | Preserve originals/digests, provenance labels, corroboration, reviewer escalation |
| AI/synthetic upload | Generated clip labeled human-shot | Explicit attestation, manifest/forensic signals, human review, uncertainty language |
| Rights fraud | Uploader lacks talent/property rights | Structured releases, signer checks, complaints/takedown, payout hold |
| IDOR | Buyer fetches private evidence by guessed ID | Opaque IDs, object-level authz, deny-by-default queries, tests |
| Location harm | Exact habitat/farm/home GPS exposed | Sensitivity classification, coarse public location, redaction preview |
| Malicious upload | Malware/polyglot/decompression bomb | Quarantine, MIME sniffing, size/decode limits, scanning, sandboxed processing |
| Injection | Metadata rendered/executed as code | Schema validation, escaping, CSP, safe parsers |
| Receipt tampering | Published result silently altered | Immutable versions, signed export, audit log, public revision status |
| Insider abuse | Reviewer leaks or changes evidence | Least privilege, separation, just-in-time access, immutable access logs |
| Scraping | Bulk theft of previews | Watermarks, throttling, bot controls, monitoring; do not claim prevention |
| Payment abuse | Stolen card/license laundering | Payment provider controls, velocity checks, manual review |
| Dependency compromise | Malicious package/build action | Lockfiles, minimal permissions, pin actions, scanning, provenance |

## Abuse cases
Creators may harass depicted people, upload sensitive land locations, or make misleading impact claims. Buyers may strip receipts, exceed territory/use, or use footage in misleading juxtapositions. Review tooling needs reporting, takedown, sanctions, evidence-preserving appeals, and safety escalation.

## Privacy
Minimize collection. Separate public receipt projection from private evidence. Encrypt in transit/at rest. Set field-level retention and deletion exceptions. Never emit document contents, exact GPS, tokens, or identity numbers to analytics/logs. Support data-subject requests while preserving legally required order/audit records.

## Security verification
Before production: data-flow review; authorization matrix tests; upload fuzzing; dependency/secret/code scanning; penetration test; incident tabletop; backup restore; webhook replay tests; rate-limit/load tests. Reassess after new evidence types, ML classifiers, external integrations, or policy changes.

## Incident priorities
Contain access, preserve forensic evidence, rotate credentials, stop unsafe publication, assess affected subjects, notify under applicable obligations, remediate, and publish a blameless learning review. Receipt revocation and buyer notification need tested runbooks.
