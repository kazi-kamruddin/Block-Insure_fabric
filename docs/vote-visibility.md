# Auditor vote visibility

While a review round is open, the Gateway withholds the individual votes and
tallies from every browser role. Assigned auditors receive an acknowledgment
for their own committed vote and can tell whether they have already voted.
The operational event feed exposes the vote payload only after it can read
and verify the corresponding closed review. A failed review read suppresses
the vote. Research reports calculate alignment against closed rounds with
an approval or rejection outcome.

After closure, the insurer and the claimant for the case can read the
votes. Auditors can read votes for their assigned rounds through the
authorized case surfaces. Generic ledger queries also require the current
assignment for the claim and its version.

## Earlier unsealed review

The earlier unsealed rounds kept submitted votes in public peer state
while voting was open. Channel members with direct ledger access could
read them. Phase 2 retained this behavior.

## R2 sealed review

For a review prepared under the active R2 roster, public state carries
only a ballot hash until its reveal transaction. Reveals begin after the
commitment deadline or after all four seats commit. On the freeze build,
the first recorded reveal closes sealing for the round. Each revealed decision
becomes part of the public ledger history, including before closure. The Gateway displays decisions
and tallies after close and checks the auditor's assignment. Three approvals
or two rejections decide the merits. Unrevealed votes abstain, and a round
below both thresholds closes as procedural failure. The same four-seat
thresholds apply to a standby round. [R2 design](oracle-v2/R2-DESIGN.md)
