# Production Readiness (Mid-Level Feature Owners, Chapter 4)

From *The New Engineering Ladder*, Appendix A.14.

- [ ] Query and memory bounds: queries use an index and are paginated or limited, with no N+1 loops or unbounded loads into memory.
- [ ] Partial failure recovery: if one step or dependency fails, a retry recovers without repeating side effects.
- [ ] Observability: structured logs include the request ID and the organization ID, along with the failing dependency.
- [ ] Backward compatibility: old and new versions can run side by side during a rolling deploy.
- [ ] Safe rollback: a flag turns the new behavior off without a deployment. The migration is additive, so the earlier release still runs against the new schema, and it avoids write-blocking locks on busy tables.
