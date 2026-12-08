# Architectural RFC: [Initiative Name]
Author(s): [Names] | Approver: [Principal, or a Staff engineer for a single service in their own area] | Status: Draft / Review / Approved / Rejected

## 1. The Subtraction Audit (Mandatory Before Proposing New Code)
* What existing code, service, or dependency will this initiative delete or retire?
  * Target for Removal: [e.g., Decommission legacy worker and drop unused tables/endpoints]
  * Decommission Milestone: [date] | Owner: [name]
* Surface Area & Line-of-Code Delta:
  * Surface Delta: [Services, data stores, tables, queues, public endpoints, and on-call rotations added vs. removed, e.g., `-1 service, -3 tables, +0 rotations`]
  * Lines Added and Deleted (context only, since agents make line counts easy to game): [N added, M deleted, net N - M]
* Why can't this be solved with zero new infrastructure?
  * [Explain why existing primitives and modules cannot absorb this workload.]

## 2. Context-Window & Cognitive Fit (Agent Legibility)
* Cohesion: Can an agent make a typical change in this module without crossing another module's public interface or reading other repositories? Name one recent change and the modules it touched. (`Yes / No, and explain`)
* Token count, for the CI warning only: [N]
* Single Source of Truth: Where does the canonical schema or contract live, and how is drift prevented deterministically?

## 3. Failure Blast Radius & Operational Ownership
* Worst-Case AI Failure Mode: If an agent introduces a subtle regression in this component, what is the maximum blast radius, and what automated check or rollback contains it?
* Human On-Call Owner: [Explicit team or squad name. "AI-maintained" is not a valid owner.]

## 4. Build vs. Buy vs. Open-Source Verdict
* [One paragraph: the verdict (build, buy, or adopt open source) and what ruled out the other two.]
