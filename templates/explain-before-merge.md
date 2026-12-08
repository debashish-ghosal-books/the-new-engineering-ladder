## Explain-Before-Merge Verification (Author Self-Audit)

### 1. Execution Path (In My Own Words)
* Entry Point: [e.g., `POST /v1/subscriptions/pause` hits `SubscriptionController.pause()`]
* Data Flow: [Explain step by step which services are called, what state changes in Postgres, and which events are emitted. Don't paste an AI summary.]

### 2. Why This Approach (Alternatives Rejected)
* Design Choice: [e.g., Used a database row lock `SELECT ... FOR UPDATE` instead of an in-memory mutex.]
* Why: [e.g., An in-memory lock only works on a single process instance; multi-instance deployments require durable coordination. The transaction commits before the downstream call.]

### 3. How I Tried to Break It (Adversarial Testing)
* Failure Case 1 Tested: [e.g., Sent a request for a resource belonging to a different `organization_id` -> Verified `404 Not Found`.]
* Failure Case 2 Tested: [e.g., Made the downstream call time out -> Verified the retry reuses the same idempotency key and the side effect happens once.]

### 4. Uncertainties to Double-Check
* Specific Review Question: [Point to the exact lines or trade-offs where you want targeted feedback, e.g., "Is the composite index on `(organization_id, status)` optimal for the query on line 48?"]
