# Software Engineering Best Practices

A curated list of guides, checklists, and linters for writing readable, reliable code and running healthy projects.

## Code review and clean code

Open these when you want practical habits for naming, structuring functions, and reviewing pull requests.

- [Naming Cheatsheet](https://github.com/kettanaito/naming-cheatsheet): Gives language-agnostic rules and patterns for choosing clear variable and function names.
- [Hacker Laws](https://github.com/dwmkerr/hacker-laws): Explains software engineering laws, theories, and principles that shape how codebases and teams behave.
- [Code Review Resources](https://github.com/joho/awesome-code-review): Collects articles, papers, checklists, and tools for running constructive code reviews.
- [Clean Code JavaScript](https://github.com/ryanmcdermott/clean-code-javascript): Adapts Clean Code principles into clear comparison examples written in JavaScript.
- [Clean Code TypeScript](https://github.com/labs42io/clean-code-typescript): Adapts Clean Code concepts into practical coding examples written in TypeScript.
- [Clean Code .NET](https://github.com/thangchung/clean-code-dotnet): Adapts Clean Code principles and supporting tools for C# and .NET projects.

## Style guides by language

Open these when you want a consistent coding standard or automated formatter for your language.

- [Google Style Guides](https://github.com/google/styleguide): Publishes Google's coding style guides for open-source projects across multiple programming languages.
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript): Defines a widely used JavaScript style guide covering syntax, formatting, and conventions.
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices): Summarizes practical guidelines for structuring, securing, and running Node.js backend applications.
- [XO](https://github.com/xojs/xo): Runs an opinionated JavaScript and TypeScript linter built on ESLint with preset defaults.
- [Uber Go Style Guide](https://github.com/uber-go/guide): Documents Go coding conventions, idioms, and performance habits used by Uber engineers.
- [C++ Best Practices](https://github.com/cpp-best-practices/cppbestpractices): Collects collaborative guidelines for writing safer, clearer, and more maintainable C++ code.

## API design

Open these when you are designing HTTP endpoints, payload formats, or automated OpenAPI checks.

- [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines): Sets out conventions for designing consistent REST APIs, HTTP responses, and error formats.
- [Zalando RESTful API Guidelines](https://github.com/zalando/restful-api-guidelines): Provides a detailed set of rules for designing consistent RESTful APIs and events.
- [Spectral](https://github.com/stoplightio/spectral): Lints JSON and YAML files to enforce style rules on OpenAPI and AsyncAPI specifications.

## Databases and migrations

Open these when you write SQL queries or want to catch risky database schema migrations before deployment.

- [SQLFluff](https://github.com/sqlfluff/sqlfluff): Lints and auto-formats SQL code across multiple database dialects and templated queries.
- [Squawk](https://github.com/sbdchd/squawk): Lints and formats PostgreSQL SQL and database migrations to catch risky schema changes.
- [Strong Migrations](https://github.com/ankane/strong_migrations): Detects unsafe database schema migrations during development before they reach production.

## Testing

Open these when you want to write tests that catch real regressions without becoming brittle.

- [JavaScript Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices): Covers practical testing patterns and pitfalls for JavaScript and Node.js applications.
- [Node.js Testing Best Practices](https://github.com/goldbergyoni/nodejs-testing-best-practices): Expands on Node.js testing practices and includes a working example application to study.

## Docker, shell and servers

Open these when you write shell scripts, build Docker images, or configure web servers and clusters.

- [The Art of Command Line](https://github.com/jlevy/the-art-of-command-line): Summarizes everyday and advanced command-line skills on a single readable reference page.
- [ShellCheck](https://github.com/koalaman/shellcheck): Runs static analysis on shell scripts to catch syntax mistakes, quoting bugs, and pitfalls.
- [Hadolint](https://github.com/hadolint/hadolint): Lints Dockerfiles and validates inline bash commands to catch common container build mistakes.
- [NGINX Admin's Handbook](https://github.com/trimstray/nginx-admins-handbook): Explains how to configure NGINX servers for better performance, security, and operational reliability.
- [NGINX Server Configs](https://github.com/h5bp/server-configs-nginx): Provides boilerplate NGINX HTTP server configuration files for common web hosting setups.
- [Polaris](https://github.com/FairwindsOps/polaris): Scans Kubernetes clusters and manifests to check workloads against configuration best practices.
- [Security Hardening Resources](https://github.com/decalage2/awesome-security-hardening): Collects security hardening guides, tools, and checklists for operating systems and servers.

## Git and project habits

Open these when setting up a repository's commit style, documentation, and team workflow conventions.

- [Every Programmer Should Know](https://github.com/mtdvio/every-programmer-should-know): Collects core technical topics and reading links that help software developers build fundamentals.
- [Conventional Commits](https://github.com/conventional-commits/conventionalcommits.org): Defines a simple specification for writing structured, readable Git commit messages consistently.
- [Project Guidelines](https://github.com/elsewhencode/project-guidelines): Lists practical conventions for Git workflow, documentation, code style, and environments in JavaScript projects.
- [Open Source Guides](https://github.com/github/opensource.guide): Shares practical guides on starting, documenting, governing, and maintaining open-source software projects.

## Frontend

Open these when building web pages and checking HTML, CSS, React patterns, accessibility, and performance.

- [HTML5 Boilerplate](https://github.com/h5bp/html5-boilerplate): Provides a starter front-end template with standard HTML, CSS, and web project defaults.
- [Front-End Checklist](https://github.com/thedaviddias/Front-End-Checklist): Lists pre-launch checks for HTML, CSS, performance, accessibility, and security on web projects.
- [CSS Protips](https://github.com/AllThingsSmitty/css-protips): Collects short, practical tips for solving common layout and styling tasks in CSS.
- [React Bits](https://github.com/vasanthk/react-bits): Summarizes React component patterns, everyday coding techniques, and common pitfalls to avoid.
- [webhint](https://github.com/webhintio/hint): Analyzes websites to report accessibility, compatibility, performance, and security issues automatically.

## For AI coding agents

Open these when you want rule files, reusable skills, and workflow habits that keep AI coding assistants on track.

- [Claude Code Best Practice](https://github.com/shanraisshan/claude-code-best-practice): Shares structured practices and workflows for moving from casual prompting to disciplined agentic coding.
- [Cursor Rules Collection](https://github.com/PatrickJS/awesome-cursorrules): Collects reusable configuration files that guide Cursor AI editor behavior across languages and frameworks.
- [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills): Provides Vercel's official collection of reusable skills for AI coding agents.
- [Supabase Agent Skills](https://github.com/supabase/agent-skills): Provides official agent skills that help AI coding assistants work cleanly with Supabase.
- [Agent Rules Books](https://github.com/ciembor/agent-rules-books): Packages AGENTS.md rules and skills adapted from Clean Code, Refactoring, DDD, and Clean Architecture.
- [Brooks Lint](https://github.com/hyhmrright/brooks-lint): Supplies portable review skills for coding agents checking architecture, technical debt, and tests.
