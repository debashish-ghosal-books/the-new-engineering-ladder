# Anti-Test-Theater (SDETs, Chapter 9)

From *The New Engineering Ladder*, Appendix A.14.

- [ ] Real boundaries: in billing, auth, tenant scoping, and payment state machines, persistence and state logic run against real Postgres and queues (Testcontainers); only third-party APIs and the clock are faked.
- [ ] Copied oracle: expected values are literals hand-computed from the spec or properties that don't restate the formula, never a retyped formula or a snapshot of the code's own output.
- [ ] Mock echo and silent asserts: every assertion can fail, it checks stored rows or the response, and async tests call `expect.hasAssertions()`.
- [ ] Gate tampering: a CI step you add fails on an added `.skip`, `retry`, `fc.pre`, narrowed generator range, lower `numRuns`, `Stryker disable` line, or regenerated snapshot, and on a deleted test, `expect`, or `examples` entry. It keeps failing until an SDET on the approver list applies an override label.
