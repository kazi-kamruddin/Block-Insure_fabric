# Block-Insure Fabric live UI verification — 29 November 2026

The two-pass check used the Windows host and Docker Desktop with the retained LevelDB channel `insurance-dev-lite-190`, web port 3219, chaincode 1.9.0 at lifecycle sequence 4, DEMO revision 1 and five peers. The source baseline was `08ad400`. The live verification used synthetic customers, accounts, episodes, receipts and transactions. The recorded claims were used for authorized UI and integrity reads.

## Ledger and workflows

- **H0 406, H2 701.** Each checkpoint agreed across all five peers. The read-only pass ended at its starting height. The H2 scan found no valid writes to the protected public claim or policy keys between heights 406 and 701. Claim 206 was covered by the write-set scan. The E3 release was ACTIVE and all three workers were restored.
- The stopped-stack archive is `data/dev-lite/backups/2026-11-26-session-c-pre-seq4-h406`. All seven SHA256 entries verified. The backup helper retained a historical sequence-3 manifest label, while the matching five-peer source read verified sequence 4.
- Full live UI proof covered enrollment, KYC, linked accounts, premium OTP, hospital intake, beneficiary association, encrypted receipt, Oracle approval, automatic payout, sealed voting, corrected appeal and an independent dossier check. The corrected appeal reached SETTLED after a version-3 panel certificate and confirmed Bank payout. Its initial version-2 Oracle request timed out with zero commitments or reveals while all three workers were online. The cause remains open.
- The cookbook exercised clean payout, mismatch referral, same-hospital duplicate, cross-hospital explanation and escalation, one- and two-worker outages, panel appeal, unpaid approval retirement, defaulted audit selection and insufficient-funds EFT recovery. The repeat-visit fixture had a matching receipt but returned AUTO_APPROVE. Model hold and resume remains an owner drill because full resume needs the independent Oracle operator. No hold was submitted.
- The terminal audit period froze only the synthetic claim `medical-d86d4f43-d3d7-436f-8d39-6c189ab7f33f`. Three organizations committed, two revealed, and the sole held claim resolved to panel review.
- The live accessibility suite passed all seven cases across the two launch modes. The customer keyboard case used browser-only OCR and appeal fixtures after its real sign-in. A separate live PDF extraction and confirmation committed successfully. The browser download of its private OCR receipt was not verified. The compatibility assessment left the existing onboarding and medical rehearsal suites STALE-TEST. The premium suite was excluded because it creates a receiving account.

| Event | Commit block | Valid transaction |
| --- | ---: | --- |
| Synthetic automatic payout | 425 | `2d3215b74118df7dd8f44082c7a3d7879b4e269f3f7e9687c739f8439535ea0d` |
| Appeal Oracle timeout | 475 | `3e21f838754343fd2f16358a3a203bc6fbccc123842f96215e4145450221ce76` |
| Version-2 appeal payout | 524 | `ce2c7746bdc0ab8f75c4fdc626a9b756da2313b26e65fdbf877c793c9ac47f84` |
| Two-worker timeout escalation | 543 | `e416bdc81b99c4a8fcad045c0f359b4c49cc885401c9ae4409c9d1263bf56969` |
| Resolve defaulted audit selection | 601 | `3c4d2fd5e62372c5b27fb42b60c22191590bc02d83777bdad937b8895a03e1ef` |
| OTP debit after the scoped EFT bounce | 651 | `f3aedff7a0014fd7fae2cf2ee3f3b2e5349ca52c68b42f6e5ea6daab27dcc636` |

## Evidence and limitations

No product source or existing test assertions changed. Verification script corrections covered the explicit Playwright context, disabled anchor lookup, pre-existing verified episode association, binary evidence response, and JSON field used for the retirement readback. The exact affected browser action or its readback was repeated where authorized.

The local evidence folder is `ai-handoffs/ui-live-verification/`. It includes the detailed coverage matrix, write journal, Tier 3 proposals, owner boot guide, coverage exceptions and synthetic ledger index. The three worker subjects share one OracleMSP and one host. The results cover this retained development profile.

## Final gates and cold rehearsal

- Fresh standalone build, lint and typecheck passed.
- Vitest passed 238 tests in 69 files.
- The worker test and syntax checks passed.
- The offline browser suite passed 11 tests.
- The UI review passed 166 cases and produced 996 PNG screenshots.
- Plain Start reached the full R2 health gate. Six sign-in profiles each passed overview and two sections in both themes at 375 px. Adding the two public Showcase captures gives 38 captures. Four live overview samples matched the persisted theme on their first animation frame, with maximum observed CLS 8.17812856414861E-05.
- The separate staged synthetic claimant reached SETTLED through automatic approval. The Bank confirmation was VALID at block 716, tx `01e44e35e172bc785584f7ca3b5a89a88c459d3c0431523cd4f3773b63ec3c4c`. All five peers agreed after the cold claim at height 717. The earlier Pass 2 checkpoint H2 remains 701. A fresh valid-write scan found no changes to the protected public record keys and E3 was ACTIVE.
- The final scoped stop left the R2 stack STOPPED with zero listeners on the verification ports. The issue 13 check could not retrieve the issue. GitHub CLI was unavailable and direct GitHub reads returned no issue content.

## Coverage totals

The live matrix records each observed state, the two standalone test compatibility issues and remaining scope gaps. Rows pending at the original memory checkpoint keep a BLOCKED-MEMORY classification until their specific live condition has been verified.

| Status | Count |
| --- | ---: |
| PASS | 145 |
| FIXED-PASS | 0 |
| FLAKY | 1 |
| STALE-TEST | 2 |
| BLOCKED-MEMORY | 104 |
| BLOCKED-T3 | 2 |
| DEFERRED-TIME | 0 |
| OWNER-DRILL | 1 |
| N/A | 2 |

The verified workflows support the owner demonstration on the retained profile. Exhaustive live branch coverage, the repeat-visit referral, the first-pass appeal Oracle decision, the private OCR receipt download and the operator-only model hold and resume rehearsal remain open.

