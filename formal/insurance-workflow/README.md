# Claim workflow verification

## Formal results used in the report

Five TLC configurations passed on 25 November 2026 with Fabric stopped.
The configurations and results are listed below. The separate JavaScript
workflow explorer checked seven invariants over 544 reachable states and
was rerun at the 26 November freeze. TLC was carried forward because the
specifications and configurations were unchanged at the freeze.

| Configuration | Distinct states | Result | Main checks |
| --- | ---: | --- | --- |
| [Claim lifecycle](InsuranceWorkflow.cfg) | 544 | Pass | Types, current approval and authorization before settlement, quorum and unique assigned reveals, request exhaustion, no conflicting final decision |
| [Oracle agreement](../oracle-v2/OracleV2.cfg) | 76,236 | Pass | Types, unique results and commitments, copied commitments excluded, exact quorum, required facts, decision or panel fallback |
| [Medical certificates](../medical-certificate/MedicalCertificate.cfg) | 173,318 | Pass | Types, certificate before payout, cover conservation, one result or vote per assignee, one effective certificate per version, execution before post-payment audit, progress |
| [Sealed panel](../medical-certificate/MedicalCertificateSealed.cfg) | 2,334 | Pass | Sealed-ballot authority, valid openings, no early opening, decisive thresholds, procedural failure and a separate standby round |
| [Model release](../medical-certificate/MedicalModelRelease.cfg) | 153 | Pass | Release authority, organizational approvals, Oracle attestations and activation delay |

These results cover bounded, abstract models. Peer dissemination,
certificate issuance and wall-clock operation remain outside the models.
[Dated TLC results](../../docs/results/r2-formal-2026-11-25.md) ·
[Freeze verification](../../docs/results/session-c-2026-11-26.md).

## Claim lifecycle configuration and explorer

`InsuranceWorkflow.tla` models claim submission, hospital verification, threshold Oracle voting, auditor fallback, appeal versioning, authorization, and settlement. The TLC configuration fixes the research profile at three Oracles, a two-vote threshold, and two claim versions.

The bounded explicit-state explorer (JavaScript) writes `reports/latest.json`. It checks one reveal per assigned subject, exhaustion and timeout, current-version approval, and settlement authorization. The regression output retains the former counterexample where two conflicts and one match leave the request open for a fourth response. In the fixed model the third response closes the request.

```bash
npm run check
```

Use `node check-model.mjs --no-write` to print the same report without writing a file, or `--report <path>` to choose a destination.

From this directory, the owner-approved TLC run uses the pinned local JAR and a 512 MB heap:

```bash
java -XX:+UseSerialGC -Xmx512m -cp .cache/tla2tools.jar tlc2.TLC -config InsuranceWorkflow.cfg InsuranceWorkflow.tla
```

Dated TLC outputs belong in [docs/results](../../docs/results). The JavaScript report records the bounded explorer only.
