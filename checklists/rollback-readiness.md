# Rollback Readiness (Platform and SRE, Chapter 11)

From *The New Engineering Ladder*, Appendix A.14.

- [ ] Fast rollback: one command reverts a release or flips a flag in minutes without any database work, and on-call has drilled it this quarter.
- [ ] Progressive delivery: risky changes ship by canary or percentage flag, and the rollout halts itself when error rate or latency crosses a threshold.
- [ ] Structured telemetry: logs, metrics, and traces include the release version and a request ID, so on-call can tie an error spike to one deploy.
- [ ] Resource and rate limits: timeouts, pool sizes, queue concurrency, and rate limits are set so a retry storm doesn't overload the service.
- [ ] Circuit breakers and fallbacks: when a dependency slows, the service fails fast or degrades instead of queuing until it falls over.
- [ ] Backward-compatible migrations: schema changes ship as expand, then migrate, then contract, so the earlier release still runs against the new schema and a rollback never needs a down-migration.
