# Architecture Checklist

Use this list to review a small web or mobile backend project before you scale the code or the team.

## Choose the shape

- [ ] **Must** The app runs as a single deployable modular monolith unless a concrete constraint forces a split. A small team ships faster with one codebase, one deployment pipeline, and local function calls instead of network hops, as shown in [modular-monolith-with-ddd](https://github.com/kgrzybek/modular-monolith-with-ddd).
- [ ] **Must** Every separate service has a written reason based on clear conditions such as independent scaling needs, a different runtime, or strict security isolation. Splitting early adds network failures, harder debugging, and deployment overhead without solving a real problem.
- [ ] Each domain module inside the monolith owns its own tables or schema and avoids joining directly across another module's private tables. Clean data boundaries let you extract a service later if traffic or team size genuinely requires it.
- [ ] Long-running or heavy background work runs in a separate worker process built from the same codebase rather than a separate microservice. Workers scale independently from the web server while keeping deployments and shared domain code simple.

## Modules and dependencies

- [ ] **Must** Code is organized by business feature or domain module instead of one large folder of controllers, services, and models. Check your top-level source tree to confirm that code for one feature lives together.
- [ ] Module dependencies flow in one direction with no circular imports between domain modules. Run [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) for JavaScript and TypeScript or [ArchUnit](https://github.com/TNG/ArchUnit) for Java in CI to fail builds on forbidden imports.
- [ ] Core business logic does not import HTTP request objects, database drivers, or third-party SDK types directly. Keeping core rules behind small interfaces makes unit tests fast and vendor changes contained.
- [ ] Shared utility folders stay small and hold only generic helpers rather than business rules. A bloated shared folder couples unrelated modules so small edits cause unexpected breakages elsewhere.

## API design

- [ ] **Must** Every list endpoint enforces a default and maximum page limit. Unbounded queries slow down the database and can exhaust server memory as tables grow.
- [ ] **Must** All endpoints validate input at the boundary and return consistent status codes: 400 or 422 for bad input, 401 and 403 for auth failures, 404 for missing records, 409 for conflicts, and 500 only for unexpected errors. Clear validation at the edge stops bad data from reaching business logic or the database.
- [ ] **Must** Create, payment, and other non-idempotent write endpoints accept an idempotency key or handle duplicate retries safely. Mobile clients and proxies retry timed-out requests, so duplicate calls must not charge a user twice or create duplicate orders.
- [ ] Resource paths use consistent plural nouns and standard HTTP verbs across all routes. Check your route list against [restful-api-guidelines](https://github.com/zalando/restful-api-guidelines) so clients do not have to guess naming conventions.
- [ ] Error responses use a single JSON shape with a stable error code and safe message, never raw stack traces or SQL errors. Hiding internal details keeps client error handling simple and avoids leaking server internals.
- [ ] The API has an explicit versioning plan, such as a path prefix or header, and treats changes to existing response fields as additive. Mobile apps stay on older builds long after a new release, so breaking response shapes breaks live users.
- [ ] An OpenAPI or schema contract documents every public route and is checked automatically in CI. Lint the spec with [spectral](https://github.com/stoplightio/spectral) so route names, status codes, and payloads stay consistent with the code.

## Data model and migrations

- [ ] **Must** Every schema change is a versioned, forward-only migration file in Git and is never applied by hand in production. Running all migrations on a fresh database should reproduce the current schema cleanly.
- [ ] **Must** Potentially locking or breaking schema changes use safe expand-and-contract steps so the running app stays online during deploys. Check migrations before merge with [squawk](https://github.com/sbdchd/squawk) for Postgres or [strong_migrations](https://github.com/ankane/strong_migrations) for Rails.
- [ ] Critical rules such as uniqueness, required fields, and foreign keys are enforced in the database as well as in application code. Concurrent requests and background scripts can bypass app-only checks and leave corrupt rows behind.
- [ ] Money, timestamps, and identifiers use exact types: integer minor units or fixed decimals for money, UTC timestamps with time zone, and consistent primary keys. Floating-point money introduces rounding errors, and local timestamps fail across time zones.
- [ ] Soft deletes, if used, are handled consistently in unique indexes and default queries so deleted rows never leak or block re-creation. Check whether a user can sign up again with the same email after deleting an account.

## Background work and events

- [ ] **Must** Every background job and event consumer is idempotent so processing the same message twice produces the same final state. Queues deliver messages at least once after crashes or timeouts, so handlers must ignore already-processed IDs.
- [ ] **Must** Failed jobs retry with backoff up to a fixed limit and then move to a dead letter queue with an alert. Infinite retries overload failing dependencies, while dropping failed jobs silently loses user work.
- [ ] Database writes that must also publish an event use the transactional outbox pattern rather than publishing directly after a commit. If the process crashes between the database commit and the broker call, a direct publish loses the event.
- [ ] Job payloads carry record IDs and small metadata instead of full database rows, and workers read fresh state when they run. Passing full snapshots causes stale overwrites when the record changes before the job executes.
- [ ] Event payloads are versioned and stay backward-compatible when fields are added. Review core messaging trade-offs in [awesome-event-driven-architecture](https://github.com/lutzh/awesome-event-driven-architecture) before building shared event flows.

## Configuration and environments

- [ ] **Must** All secrets, API keys, and environment-specific settings come from environment variables or a secret manager, never committed to Git. Inspect config files and Git history to verify no credentials are stored in the repository.
- [ ] The app validates all required configuration at startup and exits immediately with a clear error if anything is missing or invalid. Failing fast at boot catches misconfigured deploys before the server takes traffic.
- [ ] Development, staging, and production run the same build artifact with only configuration changing per environment. Building different code per environment hides bugs until production release.
- [ ] A fresh machine can boot the app and its local dependencies using one setup command or Docker Compose file and a checked-in example environment file. New teammates should be able to run the project without copying undocumented settings from chat.

## Testing

- [ ] **Must** Automated tests run on every pull request in CI and cover the critical user journeys, including auth, core writes, and billing. Failing tests must block merges so regressions do not reach the main branch.
- [ ] Integration tests run against a real database instance rather than mocking out SQL queries or ORM calls. Mocked database tests pass even when migrations, constraints, or queries fail on a real engine.
- [ ] Calls to third-party HTTP APIs and payment providers are stubbed at the HTTP boundary during automated tests. Tests that hit live external services fail randomly and break offline development.
- [ ] Tests isolate their own data so they can run in any order without leaving shared state behind. See [javascript-testing-best-practices](https://github.com/goldbergyoni/javascript-testing-best-practices) for practical ways to isolate test data and structure suites.

## Logging and health

- [ ] **Must** The app writes structured JSON logs containing a request ID, status code, duration, and user or tenant ID when present, and never logs passwords, tokens, or payment fields. Structured logs let you trace one failing request across routes and workers quickly.
- [ ] Separate liveness and readiness health endpoints exist, and readiness checks critical dependencies such as the database. Load balancers need readiness checks to hold traffic until boot finishes and liveness checks to restart hung processes.
- [ ] Unhandled exceptions and rejected promises are captured globally and sent to an error tracker such as [sentry](https://github.com/getsentry/sentry). Follow centralized error handling patterns like those in [nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) so crashes are never swallowed silently.
- [ ] The server handles shutdown signals by stopping new connections, draining in-flight requests up to a timeout, and closing database pools. Graceful shutdown avoids dropping active user requests during routine deploys.

## Documents

- [ ] **Must** The root README explains what the project does, required runtimes, local setup, how to run tests, and how to deploy. Follow the README from a clean checkout to confirm every step still works.
- [ ] A short C4 context and container diagram shows the system, users, databases, workers, and external services in one view. Store diagrams as text in Git with [C4-PlantUML](https://github.com/plantuml-stdlib/C4-PlantUML) or [mermaid](https://github.com/mermaid-js/mermaid) so updates land alongside code changes.
- [ ] Major architectural decisions and their trade-offs are recorded in short Architecture Decision Records inside the repo. Use a lightweight template from [madr](https://github.com/adr/madr) so future teammates know why a database, queue, or pattern was chosen.
- [ ] Routine operational tasks such as rolling back a release, restoring a backup, and rotating a leaked key are written in a short runbook. Documented steps prevent mistakes when the team is fixing an outage under pressure.

## Before the first real user

- [ ] **Must** Automated database backups run on a schedule, and the team has verified a full restore into a separate environment. An untested backup can turn out to be empty or corrupted when you need it most.
- [ ] Public endpoints enforce rate limits and request body size limits at the gateway or app layer. Without limits, a buggy client retry loop or simple abuse script can exhaust server resources.
- [ ] **Must** Protected endpoints check resource-level authorization on every read and write to confirm the caller is allowed to access that specific record. Checking only whether a user is logged in leaves records exposed to ID tampering.
- [ ] The team has practiced rolling back a release once in staging using the exact production deploy path. Knowing how to revert cleanly turns a bad release into a brief interruption.
- [ ] External uptime checks monitor the public health endpoint and alert the team when the service becomes unreachable. Your alerts, not your users, should be the first notice of an outage.
