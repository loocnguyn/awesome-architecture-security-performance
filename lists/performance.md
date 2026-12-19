# Performance Engineering Tools and Guides

This curated list collects active GitHub repositories for measuring, profiling, benchmarking, and monitoring software performance across web apps, services, databases, and servers.

## Learn how to measure

Start here when you need to time commands, read profiler output, or build reliable measurement habits before changing code.

- [Hyperfine](https://github.com/sharkdp/hyperfine): Times shell commands across repeated runs and compares results with basic statistics.
- [The Rust Performance Book](https://github.com/nnethercote/perf-book): Teaches how to profile, benchmark, and optimize Rust programs using practical measurement steps.
- [FlameGraph](https://github.com/brendangregg/FlameGraph): Converts sampled stack traces from profilers into interactive flamegraphs that show where time goes.
- [gprof2dot](https://github.com/jrfonseca/gprof2dot): Turns profiling output from several language profilers into visual call graph diagrams.
- [Speedbump](https://github.com/kffl/speedbump): Runs a local TCP proxy that adds configurable network delay to test slow connections.

## Web page speed

Use this group when web pages load slowly, feel laggy, or need automated checks on browser rendering metrics.

- [Front-End Performance Checklist](https://github.com/thedaviddias/Front-End-Performance-Checklist): Lists practical HTML, CSS, JavaScript, font, and asset checks for reducing page load time.
- [Awesome WPO](https://github.com/davidsonfellipe/awesome-wpo): Collects articles, books, talks, and tools focused on web performance optimization.
- [Lighthouse](https://github.com/GoogleChrome/lighthouse): Audits web pages in a browser and reports loading metrics alongside concrete improvement steps.
- [web-vitals](https://github.com/GoogleChrome/web-vitals): Measures Core Web Vitals metrics directly in visitors' browsers using a small JavaScript library.
- [WebPageTest](https://github.com/catchpoint/WebPageTest): Loads web pages in real browsers to capture request waterfalls, timing metrics, and visual filmstrips.
- [sitespeed.io](https://github.com/sitespeedio/sitespeed.io): Runs scheduled browser tests to monitor page speed, asset budgets, and loading trends over time.
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci): Runs Lighthouse audits on every commit so you catch web speed regressions before release.
- [Critical](https://github.com/addyosmani/critical): Extracts above-the-fold CSS and inlines it into HTML so pages paint sooner.
- [Quicklink](https://github.com/GoogleChromeLabs/quicklink): Prefetches links visible in the viewport during browser idle time to shorten follow-up page loads.
- [Partytown](https://github.com/QwikDev/partytown): Moves third-party scripts off the browser main thread and runs them inside a web worker.
- [Web Quality Skills](https://github.com/addyosmani/web-quality-skills): Supplies coding agent skills grounded in Lighthouse audits and Core Web Vitals guidelines.

## Bundle and image size

Use this group when JavaScript bundles or images make downloads too large for users on slower networks.

- [Bundlephobia](https://github.com/pastelsky/bundlephobia): Shows the download size of an npm package before you add it to a frontend project.
- [Webpack Bundle Analyzer](https://github.com/webpack/webpack-bundle-analyzer): Displays webpack bundle contents as a zoomable treemap so you can spot oversized modules.
- [Rollup Plugin Visualizer](https://github.com/btd/rollup-plugin-visualizer): Generates visual breakdown charts showing which modules take the most space in Rollup bundles.
- [Size Limit](https://github.com/ai/size-limit): Checks JavaScript bundle size and execution cost in pull requests against budgets you set.
- [bundlesize](https://github.com/siddharthkp/bundlesize): Compares built frontend asset sizes against configured limits during continuous integration checks.
- [sharp](https://github.com/lovell/sharp): Resizes and converts JPEG, PNG, WebP, AVIF, and TIFF images in Node.js using libvips.
- [MozJPEG](https://github.com/mozilla/mozjpeg): Encodes JPEG images into smaller files than standard encoders while keeping similar visual quality.

## Load testing

Use this group when you want to send simulated traffic to a server and see how throughput and latency hold up.

- [hey](https://github.com/rakyll/hey): Sends HTTP load from the command line as a simple replacement for ApacheBench.
- [bombardier](https://github.com/codesenberg/bombardier): Runs cross-platform HTTP load tests from the command line using Go.
- [Vegeta](https://github.com/tsenart/vegeta): Generates constant-rate HTTP load tests as a command-line tool or a Go library.
- [wrk](https://github.com/wg/wrk): Benchmarks HTTP servers from one machine with multithreaded connections and optional Lua request scripts.
- [wrk2](https://github.com/giltene/wrk2): Modifies wrk to hold a constant request rate and record latency percentiles accurately.
- [Locust](https://github.com/locustio/locust): Lets you write distributed load tests and user behavior scenarios in plain Python code.
- [k6](https://github.com/grafana/k6): Runs load test scenarios written in JavaScript on a Go engine for APIs and websites.
- [Artillery](https://github.com/artilleryio/artillery): Runs HTTP API and Playwright browser load tests locally or across distributed workers.
- [Gatling](https://github.com/gatling/gatling): Executes load tests written as code and produces detailed HTML latency and throughput reports.
- [Apache JMeter](https://github.com/apache/jmeter): Tests and measures load across web applications, APIs, and other network services.

## Benchmarks by language

Use this group when you need controlled microbenchmarks to compare functions, data structures, or framework overhead.

- [Web Frameworks Benchmark](https://github.com/the-benchmarker/web-frameworks): Compares HTTP request throughput and latency across web frameworks written in many programming languages.
- [BenchmarkDotNet](https://github.com/dotnet/BenchmarkDotNet): Runs statistical microbenchmarks for .NET code with automatic warmup and memory allocation reporting.
- [JMH](https://github.com/openjdk/jmh): Provides the official OpenJDK harness for writing accurate Java and JVM microbenchmarks.
- [Criterion.rs](https://github.com/bheisler/criterion.rs): Measures Rust code speed with statistical checks that highlight performance changes between runs.
- [Google Benchmark](https://github.com/google/benchmark): Offers a C++ library for timing small functions and comparing runs across input sizes.

## Profilers

Use these language and operating system profilers when you already know something is slow and need to find the exact lines or allocations responsible.

### .NET

Use these tools when diagnosing CPU hotspots, garbage collection pauses, or slow web requests in .NET apps.

- [Awesome .NET Performance](https://github.com/adamsitnik/awesome-dot-net-performance): Curates books, talks, articles, and open-source tools for learning .NET performance tuning.
- [MiniProfiler](https://github.com/MiniProfiler/dotnet): Measures per-request timing and SQL query durations directly inside ASP.NET and ASP.NET Core sites.
- [.NET Diagnostics](https://github.com/dotnet/diagnostics): Contains official .NET runtime diagnostic tools and guides for collecting traces, counters, and dumps.
- [PerfView](https://github.com/microsoft/perfview): Analyzes CPU usage, memory allocations, and garbage collection events in .NET applications.

### JVM

Use these tools when inspecting CPU usage, heap allocations, or live method behavior inside a running Java virtual machine.

- [async-profiler](https://github.com/async-profiler/async-profiler): Samples Java CPU and heap allocations using low-overhead JVM and Linux kernel hooks.
- [BTrace](https://github.com/btraceio/btrace): Attaches dynamic tracing scripts to a running JVM without restarting the Java process.

### Node and browser

Use these tools when tracking down event loop stalls, React rerenders, or JavaScript memory leaks.

- [Clinic.js](https://github.com/clinicjs/node-clinic): Diagnoses Node.js CPU hotspots, event loop delays, and asynchronous I/O bottlenecks with visual reports.
- [Flamebearer](https://github.com/mourner/flamebearer): Turns Node.js and V8 CPU profiler traces into interactive flamegraphs you open in a browser.
- [React Scan](https://github.com/aidenybai/react-scan): Highlights unnecessary React component renders in the browser to help locate UI slowdowns.
- [MemLab](https://github.com/meta/memlab): Automates browser runs to detect JavaScript memory leaks and inspect retained heap snapshots.

### Python

Use these tools when you need to see which Python functions consume CPU time, wall time, or memory.

- [Pyinstrument](https://github.com/joerick/pyinstrument): Samples Python call stacks and prints readable trees showing where your program spends time.
- [py-spy](https://github.com/benfred/py-spy): Profiles running Python programs from outside the process without modifying code or restarting.
- [Scalene](https://github.com/plasma-umass/scalene): Profiles Python CPU, GPU, and memory usage line by line while separating native extensions.
- [VizTracer](https://github.com/gaogaotiantian/viztracer): Traces Python function execution and displays detailed call timelines in an interactive viewer.

### Go, Rust and C++

Use these tools when inspecting CPU time, off-CPU waiting, or frame timings in compiled native services and programs.

- [Go Profiler Notes](https://github.com/DataDog/go-profiler-notes): Explains how Go's built-in CPU, memory, block, and execution profilers work in practice.
- [pprof](https://github.com/google/pprof): Analyzes and visualizes CPU and memory profiling data as call graphs and flamegraphs.
- [fgprof](https://github.com/felixge/fgprof): Samples Go goroutines to measure both on-CPU execution and off-CPU waiting like I/O.
- [flamegraph](https://github.com/flamegraph-rs/flamegraph): Generates CPU flamegraphs for Rust projects and other native binaries from one command.
- [Tracy](https://github.com/wolfpld/tracy): Captures real-time frame, CPU, lock, and memory profiling timelines for C++ and compiled code.

### Linux system wide

Use these tools when bottlenecks cross process boundaries into the Linux kernel, memory allocator, disk I/O, or CPU hardware.

- [perf-tools](https://github.com/brendangregg/perf-tools): Provides shell scripts built on Linux perf and ftrace for analyzing CPU, disk, and kernel latency.
- [Hotspot](https://github.com/KDAB/hotspot): Offers a desktop graphical interface for inspecting Linux perf recordings, flamegraphs, and call stacks.
- [BCC](https://github.com/iovisor/bcc): Supplies eBPF-based Linux tools for tracing disk I/O, networking, scheduling, and kernel events.
- [Bytehound](https://github.com/koute/bytehound): Tracks memory allocations and leaks in Linux binaries over time with a web analysis interface.
- [LIKWID](https://github.com/RRZE-HPC/likwid): Reads Linux CPU hardware performance counters and runs low-level processor and memory benchmarks.

## Databases

Use these database tools when slow queries, missing indexes, or poor server configuration limit application response times.

### PostgreSQL

Use these tools when tuning PostgreSQL configuration, reading query plans, finding slow SQL, or testing new indexes.

- [PGTune](https://github.com/le0pard/pgtune): Suggests baseline PostgreSQL configuration parameters based on your server hardware and workload type.
- [PgHero](https://github.com/ankane/pghero): Displays a PostgreSQL dashboard highlighting slow queries, missing indexes, cache hit rates, and table bloat.
- [PEV2](https://github.com/dalibo/pev2): Visualizes PostgreSQL EXPLAIN query plans as interactive diagrams to spot expensive operations.
- [postgresqltuner](https://github.com/jfcoz/postgresqltuner): Inspects a running PostgreSQL server and prints configuration and indexing tuning recommendations.
- [pgBadger](https://github.com/darold/pgbadger): Parses PostgreSQL log files to build HTML reports of slow queries, locks, and error spikes.
- [pg_stat_monitor](https://github.com/percona/pg_stat_monitor): Extends PostgreSQL to collect query performance statistics in time buckets with detailed plan data.
- [HypoPG](https://github.com/HypoPG/hypopg): Lets you test hypothetical PostgreSQL indexes in the query planner without creating them on disk.
- [Dexter](https://github.com/ankane/dexter): Reads PostgreSQL query logs and recommends indexes that lower estimated query execution cost.
- [pganalyze Collector](https://github.com/pganalyze/collector): Collects PostgreSQL query statistics and log data for ongoing database performance monitoring.

### MySQL

Use these tools when auditing MySQL server settings and tracking down configuration bottlenecks.

- [MySQLTuner](https://github.com/major/MySQLTuner-perl): Inspects a running MySQL server with a Perl script and recommends configuration adjustments.
- [Releem Agent](https://github.com/Releem/releem-agent): Monitors MySQL workload metrics and suggests server configuration changes to improve query efficiency.

### Other

Use these tools when benchmarking databases in general or tracking slow ORM queries in application code.

- [sysbench](https://github.com/akopytov/sysbench): Runs scriptable performance benchmarks for databases as well as CPU, memory, and disk workloads.

## Caching

Use this group when repeated lookups or recomputation overload your backend and you need in-memory caching.

- [BigCache](https://github.com/allegro/bigcache): Stores gigabytes of entries in Go memory while minimizing garbage collector pause overhead.

## Containers

Use this group when container images are bloated, slow to pull, or hard to inspect for network bottlenecks in Kubernetes.

- [Dive](https://github.com/wagoodman/dive): Inspects each layer of a Docker image to reveal wasted space and oversized files.
- [Slim](https://github.com/slimtoolkit/slim): Analyzes running containers and strips unused files to shrink container images without code changes.
- [Kubeshark](https://github.com/kubeshark/kubeshark): Captures and indexes live network traffic inside Kubernetes clusters using eBPF for service debugging.

## Metrics, logs and traces

Use this group when you need ongoing visibility into production latency, resource usage, logs, and distributed requests.

- [Netdata](https://github.com/netdata/netdata): Collects real-time server metrics, logs, and system health charts with minimal initial configuration.
- [Prometheus](https://github.com/prometheus/prometheus): Scrapes and stores time series metrics with a query language and built-in alerting rules.
- [Grafana](https://github.com/grafana/grafana): Visualizes metrics, logs, and traces in customizable dashboards across Prometheus and other data sources.
- [OpenTelemetry Collector](https://github.com/open-telemetry/opentelemetry-collector): Receives, processes, and exports telemetry metrics, logs, and traces in a vendor-neutral pipeline.
- [Jaeger](https://github.com/jaegertracing/jaeger): Traces distributed requests across microservices so you can see where latency accumulates.
- [SigNoz](https://github.com/SigNoz/signoz): Combines OpenTelemetry logs, metrics, and traces in one interface for investigating service slowdowns.
- [OpenObserve](https://github.com/openobserve/openobserve): Stores and searches logs, metrics, traces, and real-user monitoring data in a single platform.
- [Pyroscope](https://github.com/grafana/pyroscope): Collects continuous CPU and memory profiles over time to trace slowdowns to exact lines.
- [VictoriaMetrics](https://github.com/VictoriaMetrics/VictoriaMetrics): Stores and queries time series monitoring data as a Prometheus-compatible database backend.
- [Vector](https://github.com/vectordotdev/vector): Collects, transforms, and routes observability logs and metrics between servers and storage systems.

## Error tracking

Use this group when production bugs, crashes, or broken user sessions need stack traces and replay context.

- [Sentry](https://github.com/getsentry/sentry): Captures runtime errors, stack traces, and slow application transactions across backend and frontend code.
- [Highlight](https://github.com/highlight/highlight): Combines error monitoring with session replay, logs, and distributed traces for web applications.
- [OpenReplay](https://github.com/openreplay/openreplay): Records self-hosted browser session replays so developers can reproduce frontend errors and user stalls.
