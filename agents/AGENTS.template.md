# Repository Engineering Contract (AGENTS.md)

## 1. System Identity & Stack
* Service: [Service / Monorepo Name]
* Runtime & Language: [e.g., Node.js 22 / TypeScript strict mode / PostgreSQL]
* Architecture: Modular monolith. Packages communicate only through exported public entrypoints (`index.ts`). Deep imports into another package's internal paths are forbidden.

## 2. Build, Test & Verification Commands
Run these commands to verify changes before concluding any task:
* Typecheck: `pnpm typecheck`
* Unit Tests: `pnpm --filter <changed-package> test:unit`
* Integration Tests: `pnpm --filter <changed-package> test:int`
* Architecture & Lint Gate: `pnpm lint:arch`

## 3. Hard Architectural Rules (Zero Exceptions)
1. Every query reading or mutating tenant-scoped data MUST explicitly filter by tenant identifier (`organization_id` / `tenant_id`).
2. Asynchronous consumers, webhook handlers, and mutating retryable endpoints MUST enforce idempotency before executing side effects.
3. Use shared platform clients/utilities (`@platform/http-client`, `@platform/auth-v2`, `@platform/errors`) rather than raw HTTP clients, the global `fetch`, or ad-hoc wrappers.
4. Never swallow errors in empty `catch` blocks or mask infrastructure failures with silent fallbacks.

## 4. Banned Patterns & Deprecated Modules
* Do not use: [Deprecated internal packages or libraries]
* Do not add: Any new external dependency without explicit approval in the task specification.

## 5. Testing Standards
* Test persistence, transactions, and queries against real or ephemeral backing stores rather than mocking query builders.
* Include tests for invalid inputs, timeouts, and unauthorized/cross-tenant access.

## 6. Escalation Boundaries (Stop and Ask a Human)
Stop and request human review before proceeding if changes touch:
* Database migrations or schema definitions.
* Public API/RPC contracts or authentication/authorization/RBAC logic.
* Secrets, encryption keys, IAM policies, or production configuration.
