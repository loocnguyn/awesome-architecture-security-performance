# Awesome Architecture, Security and Performance

Reference architectures, best practices, security scanners and performance tools, with checklists you can run on your own project.

**Tick the checklists and search the tools on the website: https://loocnguyn.github.io/awesome-architecture-security-performance/**

## Check your project

Go through the items marked **Must** first. They are the ones that hurt most when missed.

| Checklist | Items | Covers |
| :-- | --: | :-- |
| [Architecture](checklists/architecture.md) | 46 | Modules, API design, migrations, background jobs, tests, documents |
| [Security](checklists/security.md) | 66 | Secrets, login, access control, payments, CI, containers, AI features |
| [Performance](checklists/performance.md) | 45 | Queries, caching, web page speed, load tests, monitoring |

## Scan it automatically

Copy [scan.yml](.github/workflows/scan.yml) to `.github/workflows/scan.yml` in your repository. On every pull request and once a week it runs three free scanners:

| Scanner | Finds |
| :-- | :-- |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | Keys and passwords anywhere in the Git history |
| [Trivy](https://github.com/aquasecurity/trivy) | Dependencies with known vulnerabilities, unsafe Docker and cloud configuration |
| [Semgrep](https://github.com/semgrep/semgrep) | Unsafe code, such as SQL injection |

It needs no account or key. A red check means something was found: open the job to see the file and line.
Scanners miss things, above all broken access control, so use the security checklist too.

## Find a tool or an example

| List | Repositories | Start with |
| :-- | --: | :-- |
| [Architecture](lists/architecture.md) | 71 | [System Design 101](https://github.com/ByteByteGoHq/system-design-101), then a reference app in your language |
| [Best practices](lists/best-practices.md) | 42 | [Zalando API guidelines](https://github.com/zalando/restful-api-guidelines), [Node.js best practices](https://github.com/goldbergyoni/nodebestpractices) |
| [Security](lists/security.md) | 101 | [OWASP Cheat Sheets](https://github.com/OWASP/CheatSheetSeries) |
| [Performance](lists/performance.md) | 91 | [Lighthouse](https://github.com/GoogleChrome/lighthouse) for pages, [k6](https://github.com/grafana/k6) for servers |

Designing a database? [Awesome Database Schemas](https://github.com/loocnguyn/awesome-database-schemas) has ten tested PostgreSQL designs to start from.

A check runs every week to find repositories that were archived, moved or deleted.

## Use it with an AI agent

Give your agent [skills/project-review/SKILL.md](skills/project-review/SKILL.md) and ask it to review your project. It goes through the checklists and reports each problem with its file and line.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). The lists and checklists are [CC0](LICENSE): use them however you like. Each linked repository has its own license.
