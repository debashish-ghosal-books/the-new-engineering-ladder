# Six-Point Diff Audit (Senior and Staff Reviewers, Chapter 5)

From *The New Engineering Ladder*, Appendix A.14.

- [ ] Diff-to-spec alignment: every changed file is in the task's scope, with no unrequested edits or drive-by refactors.
- [ ] Tenant and auth boundaries: every new read, write, and query path filters by tenant and checks permissions.
- [ ] Failure and rollback paths: a multi-step write that fails halfway leaves no half-finished state, retries are safe, and no query or loop runs without an upper bound.
- [ ] Hidden state and concurrency: two simultaneous requests can't corrupt data or repeat a side effect.
- [ ] Dependency and complexity bloat: every new library and abstraction is needed for the task.
- [ ] Test Theater: the tests exercise real behavior and error cases instead of mocking everything and counting calls.
