# Task Specification: [Feature / Change Name]

## 1. Objective & Business Context
* Goal: [One or two sentences explaining the exact user or system outcome required.]
* Trigger / Entry Point: [e.g., `POST /v1/orders/:id/cancel` or event `order.payment_failed`]
* Out of Scope (Explicit Non-Goals):
  * Do not modify [schemas or logic outside the task, e.g., billing ledgers or refund calculation].
  * Do not add new third-party dependencies without explicit approval.
  * Do not refactor unrelated files outside the listed touchpoints.

## 2. System Boundaries & Touchpoints
* Files to Modify:
  * [e.g., `packages/orders/src/services/cancellation.service.ts`]
* Existing Primitives to Reuse:
  * [e.g., `@platform/auth-v2` for the permission check (`orders:cancel`)]
  * [e.g., `@platform/idempotency` with a key scoped by tenant and resource, taken from the client's `Idempotency-Key` header]
  * [e.g., emit the domain event through the `@platform/events` outbox in the same DB transaction as the state change; never call the broker inside the transaction]

## 3. Data Contracts & Edge Cases
* Input Validation: Reject invalid payloads or out-of-range fields with `400 Bad Request`.
* Authorization: [e.g., Callers without the required permission (`orders:cancel`) get `403 Forbidden`]
* State Machine Rules:
  * Allowed transitions: [e.g., `PENDING` or `CONFIRMED` -> `CANCELLED`]
  * Disallowed transitions: [e.g., `SHIPPED` or `DELIVERED` -> `409 Conflict`]
  * Idempotent replay: [e.g., Duplicate request for already `CANCELLED` returns `200 OK` without duplicate side effects]
* Tenant Isolation: Every query reading or mutating tenant-scoped data MUST filter by tenant identifier (`organization_id` / `tenant_id`). A resource in another tenant returns `404 Not Found`, never `403`.

## 4. Failure Modes & Resilience
* Downstream Timeout / Error: Define exact rollback, retry, or error-mapping behavior when a dependency times out or fails.
* Concurrency: Define locking, unique constraints, or optimistic version checks under parallel requests.

## 5. Verification & Acceptance Criteria (Definition of Done)
Verify all items before opening a pull request:
- [ ] Unit tests cover state transitions, validation errors, and idempotent retries.
- [ ] Integration tests verify real persistence/data boundaries and cross-tenant isolation.
- [ ] Concurrency/race behavior is tested where parallel mutations are possible.
- [ ] Typecheck, lint, and architecture checks pass with exit code `0`.
