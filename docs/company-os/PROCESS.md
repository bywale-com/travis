# Developing this proposal with Tessera

This is a project-specific reading of Tessera’s [build process](https://github.com/bywale-com/tessera/blob/2bcdc213436588540fac23cc789cc8ec2cef5b1c/docs/BUILD-PROCESS.md) and [interaction philosophy](https://github.com/bywale-com/tessera/blob/2bcdc213436588540fac23cc789cc8ec2cef5b1c/docs/INTERACTION-PHILOSOPHY.md). It leaves the existing [Travis protocol](../BUILD-PROTOCOL.md) in place.

The founder decides outcomes, priorities, budget, accounts, access, hosting, release and merge. The builder records reversible decisions within scope and the reasons for them. Propose changes to outcomes or scope in the PRD first.

## Before the first slice

1. Complete PRD.md with observable outcomes, exclusions, modules, agent abilities, failures and decisions. Agree scope and order with the founder.
2. Write STATE-MODEL.md. Enumerate entities, states, events, transitions, conditions and invariants. Separate view, context, durable records and external events. Selecting an agent changes context. A provider response may change a record. Animation cannot certify success.
3. Derive DATA-MODEL.md from behaviour. For each state, ask if it must survive refresh, be visible to someone else or be read later. Store it only if needed. Specify location, retention and access.

Complete all three before slicing. Revise them as design reveals gaps.

## For each end-to-end action

Draw all applicable states in Paper while writing the PRD inventory. Match layer, rule, code and test identifiers. Trace each changeable thing to a control or mark it off-screen. Trace every control to a rule. Compare drawn.txt with the inventory in both directions. Tessera automates this comparison in its own repository.

Write INTERACTION-DESIGN.md and answer Tessera’s 14 questions in interaction.yaml for each element and moment. Use motion/ for executable previews, including how an agent brings evidence forward and restores a prior view. Review the writing, drawing and experience together with the founder before production implementation.

Commit and confirm the documents remotely before code. Tessera uses one branch and draft PR per version, with dependent versions targeting the preceding branch. Implement each accepted slice, verify in a real browser and with a real agent connection, and record results and omissions in EVIDENCE.md.

## Closing a version

Account for every inventory entry and visible element. Assign deferred controls to a version. Resolve interaction questions, compare movement with previews, and verify operation without motion, pointer or colour. Record evidence for every outcome and obtain founder acceptance. A hotfix restores accepted behaviour. New outcomes belong in an amended PRD or a new version.

[Reference version packet](https://github.com/bywale-com/tessera/tree/2bcdc213436588540fac23cc789cc8ec2cef5b1c/docs/v0.3) · [Design system](https://github.com/bywale-com/tessera/blob/2bcdc213436588540fac23cc789cc8ec2cef5b1c/docs/DESIGN-SYSTEM.md) · [Motion](https://github.com/bywale-com/tessera/blob/2bcdc213436588540fac23cc789cc8ec2cef5b1c/docs/MOTION.md)
