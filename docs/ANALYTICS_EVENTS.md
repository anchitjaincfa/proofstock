# Analytics Events

## Rules
Use lower_snake_case; include `schema_version`, anonymous/session ID, event timestamp, route, and environment. Use stable opaque IDs for asset/collection/receipt. Never include names, emails, exact GPS, free-text claims, evidence contents, document URLs, payment data, or authentication secrets. Honor consent and deletion requirements.

| Event | Trigger | Safe properties |
|---|---|---|
| catalog_viewed | Browse results render | query_present, filter_keys, result_count |
| search_submitted | User submits search | query_length, filter_keys (not raw query by default) |
| asset_opened | Asset detail opens | asset_id, source_surface |
| preview_started | Playback begins | asset_id, preview_id |
| receipt_opened | Receipt viewed | receipt_id, mode, source_surface |
| evidence_section_opened | Receipt section expands | receipt_id, evidence_type, decision_state |
| collection_opened | Collection page opens | collection_id |
| cart_item_added | License added | asset_id, license_family, currency, price_band |
| checkout_started | Checkout begins | item_count, currency, total_band |
| license_completed | Simulated/real order succeeds | order_id, item_count, license_family, environment |
| trust_check_toggled | Author checklist changes | check_key, resulting_state |
| publication_blocked | Publish attempt fails | blocker_codes, policy_version |
| receipt_published | Publish succeeds | receipt_id, policy_version, limitation_count |
| review_case_updated | Reviewer action saved | case_id, from_state, to_state, reason_code |
| redaction_changed | Visibility changes | field_class, new_visibility |
| correction_issued | Receipt corrected | receipt_id, reason_code |
| receipt_revoked | Receipt revoked | receipt_id, reason_code |
| error_presented | Recoverable UI error | route, error_code, operation |

## Funnels
Discovery: catalog_viewed → asset_opened → preview_started → receipt_opened. Commerce: asset_opened → cart_item_added → checkout_started → license_completed. Supply: upload (production) → checks complete → review → receipt_published. Track comprehension research separately; clicks are not evidence of trust.

## Governance
Each event has an owner, purpose, retention, lawful basis/consent classification, schema tests, and downstream inventory. New properties receive privacy review. Access is least-privilege. Production and demo data are separated. Event quality monitors volume, null rate, cardinality, and version adoption.
