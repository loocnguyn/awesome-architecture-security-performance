# Web and Mobile Backend Security Checklist

This checklist helps a small team review its own web or mobile backend for common defensive security gaps before launch and after major changes.

## Secrets

- [ ] **Must** No secret is in the Git history. Scan the full repository history with [Gitleaks](https://github.com/gitleaks/gitleaks) and rotate any key that was ever committed.
- [ ] **Must** Production secrets are stored outside the codebase in environment variables or a secret store. Keeping credentials in a manager like [Infisical](https://github.com/Infisical/infisical) or encrypted with [SOPS](https://github.com/getsops/sops) stops keys from leaking through source code.
- [ ] Local `.env` files and private key files are listed in `.gitignore`. Check `.gitignore` before committing so developer credentials never reach the remote repository.
- [ ] Development, staging, and production use separate keys and credentials. Separate credentials ensure a leak in a test environment cannot expose real user data.

## Login and passwords

- [ ] **Must** Passwords are hashed with Argon2id, scrypt, or bcrypt using a unique salt per password. Slow password hashing follows the [OWASP Cheat Sheet Series](https://github.com/OWASP/CheatSheetSeries) and slows down offline cracking if the database leaks.
- [ ] **Must** Login and password reset endpoints enforce rate limits. Limiting repeated attempts per account and per IP address slows brute-force and credential-stuffing attacks.
- [ ] Admin accounts require multi-factor authentication, and regular users can enable it. A second factor such as an authenticator app or passkey stops account takeover when a password is stolen.
- [ ] Password reset links use a random, single-use, short-lived token stored as a hash in the database. Hashing and expiring reset tokens stops attackers from guessing, reusing, or reading valid links from a database backup.
- [ ] Login and password reset responses do not reveal whether an email address is registered. Generic messages prevent attackers from building a list of valid user accounts.

## Sessions and tokens

- [ ] **Must** Session cookies set the `HttpOnly`, `Secure`, and `SameSite` flags. These attributes block JavaScript from reading the cookie, require HTTPS, and reduce cross-site request forgery.
- [ ] **Must** JWT verification checks the signature against an explicit allowlist of algorithms along with expiry, issuer, and audience claims. Strict checks stop attackers from forging tokens with the `none` algorithm or swapping signing methods.
- [ ] Sessions and access tokens have short idle and absolute timeouts, and session IDs rotate on login. Short lifetimes limit the window of a stolen token, and rotating IDs stops session fixation.
- [ ] Logging out or changing a password revokes active sessions and refresh tokens on the server. Server-side revocation makes stolen tokens stop working immediately instead of staying active until expiry.

## Access control

- [ ] **Must** Every endpoint verifies that the signed-in user owns or has permission to access the requested record. Taking the user ID from the verified session instead of request parameters stops users from reading or editing someone else's data by changing an ID.
- [ ] **Must** Admin and internal routes enforce role checks on the server, not only in the client UI. Hiding buttons in the frontend does not stop anyone from calling the backend endpoint directly.
- [ ] Routes deny access by default and require explicit authentication and authorization rules. A deny-by-default middleware prevents new endpoints from shipping without access checks.
- [ ] Automated tests check access control using at least two user accounts and one signed-out client. Cross-user tests catch object-level permission bugs before code reaches production.

## Input and output

- [ ] **Must** Every database query uses parameterised queries or prepared statements instead of string concatenation. Separating query code from user input prevents SQL and NoSQL injection, and [Semgrep](https://github.com/semgrep/semgrep) can flag unsafe query building in source code.
- [ ] **Must** User-controlled output is encoded for its output context, and any allowed rich HTML is cleaned with an allowlist sanitizer. Proper encoding stops cross-site scripting when untrusted text is rendered in browsers.
- [ ] Server-side requests to user-supplied URLs check an allowlist and block private, loopback, and cloud metadata IP addresses after DNS lookup. Blocking internal addresses prevents server-side request forgery against cloud metadata services and internal APIs.
- [ ] Untrusted input is parsed with safe formats like JSON and schema validation rather than unsafe native deserialisers. Avoiding native object deserialisation on user data prevents remote code execution.
- [ ] File paths built from user input are resolved inside a fixed base directory and rejected if they escape it. Path containment checks block traversal inputs like `../` from reading or overwriting files on the server.

## File uploads

- [ ] **Must** Uploaded files are checked by file content (magic bytes) and maximum size against a strict allowlist of types. Inspecting actual file bytes instead of trusting the filename or `Content-Type` header blocks disguised scripts and oversized payloads.
- [ ] Uploaded files are renamed to random generated IDs and stored outside the web root or in an isolated object bucket. Random filenames prevent path traversal and stop uploads from overwriting existing files.
- [ ] User-uploaded files are served from a separate domain with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`. Serving uploads off a separate origin prevents browsers from running uploaded HTML or SVG files with your app's cookies.

## API

- [ ] **Must** Request payloads are filtered through explicit field allowlists instead of binding raw JSON directly to database models. Field allowlists block mass assignment attacks where a caller sets restricted fields like `role` or `isAdmin`.
- [ ] CORS allows only explicit trusted frontend origins and never combines wildcard `*` with credentials. Inspect response headers to confirm untrusted websites cannot make authenticated browser requests to your API.
- [ ] API endpoints enforce rate limits and request body size limits. Request limits reduce scraping and resource exhaustion, and the [API Security Checklist](https://github.com/shieldfy/API-Security-Checklist) covers related API controls.
- [ ] Production error responses return generic messages without stack traces, SQL errors, or internal file paths. Send a malformed request to staging to confirm internal details stay in server logs rather than client responses.

## Database

- [ ] **Must** The application connects with a least-privilege database account that cannot drop schemas or administer the server. Narrow runtime permissions limit what an attacker can change if an injection bug or credential leak happens.
- [ ] **Must** Automated encrypted backups run on a schedule and pass a regular restore test into a separate environment. A restore test confirms your backups are readable and usable before an incident or bad migration happens.
- [ ] Multi-tenant tables enforce row-level security or strict tenant scoping in the database layer. On Postgres, [Splinter](https://github.com/supabase/splinter) flags tables that are missing row-level security policies.

## Payments and webhooks

- [ ] **Must** Incoming webhooks verify the cryptographic signature on the raw request body using constant-time comparison. Checking signatures before processing stops attackers from sending forged payment-succeeded events.
- [ ] **Must** Order totals, item prices, discounts, and currency are calculated on the server from trusted database records. Never trusting client-sent prices prevents users from modifying requests to pay less.
- [ ] Webhook handlers reject stale timestamps and store processed event IDs to ignore duplicates. Timestamp checks and idempotency records stop replay attacks and double-credited orders.

## HTTP headers and TLS

- [ ] **Must** All web and API traffic uses HTTPS with TLS 1.2 or newer, HSTS enabled, and automatic certificate renewal. Check deployed endpoints with [testssl.sh](https://github.com/drwetter/testssl.sh) to catch weak protocols or certificate issues.
- [ ] HTTP responses set `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, and clickjacking protection via `frame-ancestors` or `X-Frame-Options`. Express backends can apply baseline headers with [Helmet](https://github.com/helmetjs/helmet), and you can verify them in browser developer tools.
- [ ] Server and framework version headers such as `X-Powered-By` are removed or hidden. Hiding software versions gives automated scanners less information about what stack you run.

## Dependencies

- [ ] **Must** Lockfiles are committed and CI scans dependencies for known vulnerabilities on every change. Running [OSV-Scanner](https://github.com/google/osv-scanner) against lockfiles flags packages with published security advisories before deployment.
- [ ] Dependency updates run through automated pull requests and unused packages are removed regularly. Tools like [Renovate](https://github.com/renovatebot/renovate) open update pull requests so security fixes do not pile up.
- [ ] New packages are checked for typosquatting, maintainer history, and unexpected install scripts before installation. A quick check on the package registry helps keep malicious packages out of your build.

## CI and deploy

- [ ] **Must** The main branch is protected with required code reviews, required status checks, and blocked force-pushes. Branch protection stops unreviewed or tampered commits from reaching production.
- [ ] Third-party CI actions and plugins are pinned to full commit SHAs rather than mutable version tags. Pinning prevents a hijacked upstream tag from changing your build steps, and [zizmor](https://github.com/zizmorcore/zizmor) checks GitHub Actions workflows for risky patterns.
- [ ] CI jobs use least-privilege token permissions and short-lived OIDC credentials instead of long-lived cloud keys. Restricting CI tokens limits what a compromised build step can read or deploy.

## Containers

- [ ] Container processes run as a non-root user with unnecessary Linux capabilities dropped. Running without root limits what an attacker can alter if the application process is compromised.
- [ ] Container images use minimal, version-pinned base images and are scanned before deployment. Scan built images with [Trivy](https://github.com/aquasecurity/trivy) and check Docker host settings with [Docker Bench for Security](https://github.com/docker/docker-bench-security).
- [ ] Secrets and `.git` directories are excluded with `.dockerignore` and never copied into image layers. Files added to an image layer stay in the image history even if deleted in a later build step.

## Cloud storage

- [ ] **Must** Storage buckets block public access by default and serve private files only through short-lived signed URLs. Check bucket policies directly or scan your cloud account with [Prowler](https://github.com/prowler-cloud/prowler) to catch unintended public buckets.
- [ ] Storage buckets enable encryption at rest and use IAM policies scoped only to the buckets and prefixes the app needs. Scoped policies stop one compromised service from reading unrelated backups or user files.
- [ ] Public assets and private user uploads live in separate buckets. Separating public and private buckets prevents a public-read policy change from exposing private user files.

## Mobile app

- [ ] **Must** No private API key, admin credential, or signing secret is embedded in the mobile app bundle. Treat everything inside an Android or iOS app package as public because anyone can decompile it.
- [ ] Session tokens and sensitive user data on the device are stored in iOS Keychain or Android Keystore rather than plain preferences or files. OS secure storage protects credentials from other apps and unencrypted device backups.
- [ ] Release builds disable debug logs, cleartext HTTP traffic, and insecure app backup flags. Run [mobsfscan](https://github.com/MobSF/mobsfscan) on Android and iOS source code to catch insecure build settings before release.

## AI features

- [ ] **Must** AI tool and function calls run with least-privilege permissions and require user confirmation before destructive or sensitive actions. Narrow tool scopes limit the damage if prompt injection tricks the model into calling a tool.
- [ ] System instructions are kept separate from untrusted user or retrieved text, and prompts are tested against injection attacks. Review common AI risks in [OWASP Top 10 for LLM Applications](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) and run automated prompt tests with [promptfoo](https://github.com/promptfoo/promptfoo).
- [ ] Model output is treated as untrusted input and validated or encoded before rendering in HTML or passing to queries and APIs. Treating model responses as untrusted prevents indirect XSS, broken links, and unsafe downstream calls.
- [ ] AI endpoints enforce per-user rate limits, token limits, and hard monthly spend caps on provider keys. Usage and spend limits prevent an abusive user or stuck loop from running up an unexpected bill.

## Personal data

- [ ] The product collects only the personal data it needs and deletes or anonymizes old records on a defined schedule. Storing less personal data reduces both compliance work and the harm caused by a breach.
- [ ] Sensitive personal data is encrypted in transit and at rest, and users have a working way to delete their account and data. Scan source code with [Bearer](https://github.com/Bearer/bearer) to spot where sensitive personal data flows or leaks.
- [ ] Production database and customer data access is limited to the teammates who need it, using individual named accounts. Individual accounts make it clear who viewed or changed customer records.

## Logs and alerts

- [ ] Security events such as logins, failed logins, password resets, permission denials, and admin actions are logged with timestamps and actor IDs. Audit logs let the team trace what happened if an account is abused.
- [ ] Application logs never record passwords, tokens, session cookies, payment card numbers, or sensitive personal fields. Search recent staging logs for `password`, `token`, and `Authorization` to verify no secrets leak into logs.
- [ ] Logs are shipped off the application server to central storage, and alerts notify the team on spikes in failed logins, webhook failures, or 5xx errors. Off-host logs survive server compromise, and alerts help the team notice active attacks quickly.

## When something goes wrong

- [ ] The team keeps an up-to-date list of every API key, database credential, and signing secret with steps to rotate and revoke each one. Knowing where every secret lives saves time during an active leak.
- [ ] The team can revoke active user sessions, disable compromised accounts, and pause affected webhooks or integrations within minutes. Test the revoke steps in staging so nobody has to figure them out during an incident.
- [ ] A short incident plan states how to notify affected users promptly if accounts or personal data are exposed and how to record root-cause fixes. Telling users quickly lets them change reused passwords and limits further damage.
