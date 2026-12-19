# Performance Checklist

Use this list to find and fix speed and scaling bottlenecks in a small web or mobile backend project.

## Measure first

- [ ] **Must** Baseline latency, throughput, and error rates are recorded for the main endpoints before making any performance changes. Without a baseline, you cannot verify whether an optimization helped or made another path slower.
- [ ] **Must** Latency tracking measures p95 and p99 response times rather than only averages. Averages hide slow tail requests where part of your users wait far longer than normal.
- [ ] Performance checks run against realistic data volumes and distributions, not a tiny set of seed rows. Queries that feel instant on a few test records often stall once tables grow to production size.
- [ ] CPU and memory hotspots are confirmed with a profiler before refactoring code. Use a stack visualizer such as [FlameGraph](https://github.com/brendangregg/FlameGraph) to verify where time is spent instead of guessing.

## Database

- [ ] **Must** Every frequent filter, join, foreign key, and sort column has an index verified against real queries. Review slow queries or use a dashboard such as [pghero](https://github.com/ankane/pghero) for Postgres to spot missing indexes and repeated full scans.
- [ ] **Must** Endpoints fetch related records in batches or joins rather than running N+1 queries inside loops. Turn on SQL query logging in development and confirm that fetching a list runs a fixed number of queries regardless of list length.
- [ ] **Must** Critical and slow queries have been checked with EXPLAIN ANALYZE on realistic data. Paste Postgres query plans into [pev2](https://github.com/dalibo/pev2) to spot full table scans, expensive sorts, and bad row estimates.
- [ ] Database connection pool sizes are explicitly configured and bounded across all app instances so total connections stay under the database limit. Unbounded pools or scaled replicas can exhaust connections and stall every incoming request.
- [ ] Large list endpoints use cursor (keyset) pagination instead of deep OFFSET pagination and select only needed columns. Deep OFFSET forces the database to scan and discard every skipped row on each page.
- [ ] Every database query and connection checkout sets an explicit timeout. One stuck query or lock should fail fast rather than holding connections until the whole server stalls.
- [ ] Bulk inserts and updates execute in batches instead of one statement per row in a loop. Batching reduces network round trips and transaction overhead during imports and background jobs.

## API and server

- [ ] **Must** Every outbound HTTP call to external APIs sets explicit connect and read timeouts. A stalled third-party service without a timeout ties up worker threads or connections until your own backend stops responding.
- [ ] Slow tasks such as sending email, creating PDFs, resizing uploads, or building exports run in a background worker instead of blocking the HTTP request. Returning early keeps API latency predictable and prevents client timeouts.
- [ ] Request handlers avoid blocking the event loop or worker threads with heavy synchronous CPU work or synchronous file I/O. Profile Node.js servers with [node-clinic](https://github.com/clinicjs/node-clinic) to find event loop delays and memory spikes under load.
- [ ] API responses return only the fields the client uses and stream large downloads instead of buffering them in memory. Oversized JSON payloads waste serialization CPU, mobile bandwidth, and client parsing time.
- [ ] Outbound HTTP clients reuse TCP and TLS connections with keep-alive pooling instead of opening a fresh connection per request. Connection reuse avoids repeated handshakes on calls to internal services and external APIs.

## Caching

- [ ] **Must** Every cached item has an explicit time-to-live (TTL) and the cache enforces a memory limit with eviction. Caches without expiration or size bounds eventually fill memory and crash the cache or app server.
- [ ] Caching is limited to slow, read-heavy, or expensive work and never used to hide an unindexed database query. Fix the underlying query first so cache misses do not overload the database.
- [ ] Every cache key has a clear invalidation rule, such as deleting on write or versioning the key, so users do not read stale data after updates. Update a record and confirm the next read returns the updated value.
- [ ] Popular cache keys guard against cache stampedes using request coalescing, locking, or jittered TTLs. When a hot key expires under heavy traffic, many concurrent misses can hit the database at the same moment.

## Frontend

- [ ] **Must** Core pages meet the good Core Web Vitals limits: LCP at or below 2.5 s, INP at or below 200 ms, and CLS at or below 0.1. Track real user sessions with [web-vitals](https://github.com/GoogleChrome/web-vitals) and run repeatable page audits with [lighthouse](https://github.com/GoogleChrome/lighthouse).
- [ ] **Must** Initial JavaScript bundles are code-split by route and checked against a size budget in CI. Run [size-limit](https://github.com/ai/size-limit) on pull requests so heavy dependencies cannot slip into the main bundle unnoticed.
- [ ] Third-party scripts such as analytics, chat widgets, and embeds load asynchronously or after main content is interactive. Render-blocking third-party scripts delay initial display and hurt both LCP and INP.
- [ ] Long lists and large tables use pagination or windowing instead of rendering large numbers of DOM nodes at once. Oversized DOM trees slow down layout, scrolling, and input handling on mobile browsers.
- [ ] Client data fetching avoids request waterfalls by loading independent requests in parallel or preloading on the server. Sequential fetches wait for each round trip before starting the next and add noticeable delay on cellular networks.

## Images and fonts

- [ ] **Must** Images are resized to display dimensions, served in modern compressed formats such as WebP or AVIF, and given explicit width and height attributes. Oversized images waste bandwidth and missing dimensions cause layout shifts, and tools like [sharp](https://github.com/lovell/sharp) handle resizing and format conversion in Node.js pipelines.
- [ ] Above-the-fold hero images load eagerly with high priority, while below-the-fold images use native lazy loading. Lazy-loading the main hero image delays LCP, while eager-loading offscreen images slows down initial page load.
- [ ] Web fonts are subsetted to needed character sets, served in WOFF2 format, and limited to the weights actually used. Unused font styles and full character sets add unnecessary weight to initial page loads.
- [ ] Web fonts declare a font-display rule such as swap or optional so text stays readable while fonts download. Without a fallback display rule, browsers can leave page text invisible on slow mobile connections.

## Network and CDN

- [ ] **Must** Text API responses and static assets are compressed with Brotli or gzip. Check response headers in browser dev tools or compare your setup with [server-configs-nginx](https://github.com/h5bp/server-configs-nginx) to confirm compression is enabled.
- [ ] Static assets use content-hashed filenames with long immutable Cache-Control headers and are served through a CDN close to users. Content hashes let browsers and CDNs cache files safely without serving stale builds after deploys.
- [ ] Public endpoints serve traffic over HTTP/2 or HTTP/3 with TLS enabled. Newer HTTP versions multiplex requests over one connection and reduce head-of-line delays on high-latency mobile networks.
- [ ] Cacheable public GET responses send ETag or Last-Modified headers so clients can reuse unchanged payloads with conditional requests. Returning 304 Not Modified saves bandwidth and speeds up repeat views in web and mobile apps.

## Containers and cold starts

- [ ] **Must** Production container images use multi-stage builds and minimal base images with no compilers, caches, or test files left behind. Inspect image layers with [dive](https://github.com/wagoodman/dive) to find and remove bloat that slows image pulls and startups.
- [ ] App startup avoids heavy synchronous work such as large file scans or full cache prewarming before answering health checks. Slow boot times delay autoscaling and cause rolling deploy timeouts.
- [ ] Container CPU and memory limits match measured load, and runtime heap limits respect the container memory limit. If a runtime assumes all host RAM is available, the kernel kills the container under traffic spikes.
- [ ] Serverless functions and scale-to-zero services keep dependencies trimmed for fast cold starts or keep a warm minimum instance on latency-sensitive paths. Measure cold start latency after an idle period instead of testing only warm calls.

## Load test before launch

- [ ] **Must** A repeatable load test exercises the top read and write user flows at expected peak traffic before launch. Script realistic user journeys with [k6](https://github.com/grafana/k6) or [locust](https://github.com/locustio/locust) instead of testing only a static health endpoint.
- [ ] Load testing includes both a sudden traffic spike test and a longer soak test. A brief test can pass even when a gradual memory leak or connection leak crashes the server over time.
- [ ] Load tests run against a staging environment that matches production architecture and database size rather than a local laptop with tiny test data. Local runs hide network latency, connection limits, and disk contention.
- [ ] Load test notes record the breaking point, the first resource that saturated (CPU, memory, database connections, or external API quota), and p95 latency at peak load. Knowing what breaks first shows what to scale as user traffic grows.

## Watch in production

- [ ] **Must** Every service exports request rate, error rate, and p95 latency per route to a monitoring system with alerts on sustained spikes. Collect these metrics with tools such as [prometheus](https://github.com/prometheus/prometheus) so slowdowns surface before users report them.
- [ ] **Must** Distributed traces or server timing breakdowns separate database, cache, and external API time for slow requests. Export traces with [opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) so you can pinpoint which downstream call caused a slowdown.
- [ ] Database slow query logs, CPU, disk usage, and connection pool saturation are graphed and covered by alerts. Full disks and exhausted connection pools are among the fastest ways a small backend goes completely offline.
- [ ] Real user performance (Core Web Vitals on web or screen load time on mobile) is tracked continuously after each release. Lab tests catch obvious regressions, while field data shows how the app performs on real devices and cellular links.
