# Templates

Document templates from *The New Engineering Ladder*, Appendix A. Replace the placeholders in brackets.

| File | From the book |
|---|---|
| [`explain-before-merge.md`](explain-before-merge.md) | A.1 Explain-Before-Merge Block (Junior Engineers, Chapter 3) |
| [`TASK_SPEC.md`](TASK_SPEC.md) | A.2 TASK_SPEC.md Template (Senior Engineers, Chapter 5) |
| [`DELETE_BEFORE_GENERATE_RFC.md`](DELETE_BEFORE_GENERATE_RFC.md) | A.5 Delete-Before-Generate RFC Template (Principal Engineers, Chapter 8) |

## A.1 Explain-Before-Merge Block (Junior Engineers)

Paste this block into the pull request description before you ask for review. If you can't fill in a field from your own understanding, the pull request isn't ready.

The block is [`explain-before-merge.md`](explain-before-merge.md). To make it the default, save it as `.github/pull_request_template.md`.

## A.2 TASK_SPEC.md Template (Senior Engineers)

Write the spec before you hand the work to an agent or a teammate, so the scope and the invariants are written down, along with the checks that define "done."

The template is [`TASK_SPEC.md`](TASK_SPEC.md).

## A.5 Delete-Before-Generate RFC Template (Principal Engineers)

Require this RFC for anything that adds a deployable service, data store, queue, or on-call rotation. Add a CI step that fails the pull request unless the RFC it references is in `rfcs/` on the main branch with `Status: Approved`, and add an `rfcs/` line to CODEOWNERS that lists the approvers (Chapter 8).

The template is [`DELETE_BEFORE_GENERATE_RFC.md`](DELETE_BEFORE_GENERATE_RFC.md).
