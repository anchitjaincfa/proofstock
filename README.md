# Proofstock

**Human-made footage, receipts included.**

Proofstock is a fictional product demo for licensing creator-shot stock footage with structured provenance, rights context, and review history. The initial focus is sustainable, local, and organic brands and agencies that need visuals for claim-sensitive work.

> Demo notice: all creators, assets, evidence, signatures, reviews, prices, and transactions are fictional. A Trust Receipt is not certification, legal advice, or a guarantee that a depicted claim is true.

## Product surface
- Browse footage, creators, and curated collections.
- Inspect creator attestations, evidence, rights state, checks, and limitations.
- Assemble a draft receipt in Trust Studio with publication gates and redaction controls.
- Explore a fictional review case and simulated license journey.

## Local development
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`. Use the scripts defined in `package.json` for linting, typechecking, testing, and production builds.

## Documentation
Start at [`docs/INDEX.md`](docs/INDEX.md). Product truth and production gaps are tracked in [`FEATURE_STATUS.md`](FEATURE_STATUS.md). Key references include the product requirements, architecture, Trust Standard, threat model, content policy, licensing model, roadmap, analytics taxonomy, and production migration gate.

## Design principles
1. Claims are narrow and distinguish assertions from checks and decisions.
2. Missing evidence and uncertainty remain visible.
3. Privacy-safe public projections are separate from private evidence.
4. Receipts are versioned, correctable, and revocable.
5. Fixture-backed behavior is never represented as a live operational control.

## Status
Early demonstration. See [`FEATURE_STATUS.md`](FEATURE_STATUS.md) before interpreting any capability as implemented or production-ready.
