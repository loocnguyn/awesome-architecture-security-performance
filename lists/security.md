# Developer Security Tools and Guides

This list gathers practical tools, standards, and practice apps for developers securing their own software projects.

## Learn and check against a standard

Start here when you want to learn common security risks, follow design checklists, or plan threats before coding.

- [Security 101](https://github.com/microsoft/Security-101): Eight introductory lessons from Microsoft that teach core cybersecurity concepts to beginners.
- [OWASP Top 10](https://github.com/OWASP/Top10): Reference list of the ten most common security risks in web applications.
- [OWASP Cheat Sheet Series](https://github.com/OWASP/CheatSheetSeries): Short, topic-focused guides showing how to implement common application security controls safely.
- [OWASP ASVS](https://github.com/OWASP/ASVS): Detailed security verification checklist for designing, building, and testing web applications.
- [OWASP API Security](https://github.com/OWASP/API-Security): Reference project documenting the main security risks that affect application programming interfaces.
- [API Security Checklist](https://github.com/shieldfy/API-Security-Checklist): Practical checklist of security checks to review when designing, testing, and shipping APIs.
- [OWASP WSTG](https://github.com/OWASP/wstg): Detailed guide explaining how to test web applications and web services for security flaws.
- [OWASP Threat Dragon](https://github.com/OWASP/threat-dragon): Diagramming application for creating threat models and recording potential risks before writing code.

## Secrets in code

Use these scanners before committing or merging code so API keys, tokens, and passwords never leak into your repository.

- [Gitleaks](https://github.com/gitleaks/gitleaks): Scans git repositories, commits, and local files to find hardcoded secrets and credentials.
- [TruffleHog](https://github.com/trufflesecurity/trufflehog): Finds leaked credentials in code and checks whether discovered keys are still active.
- [detect-secrets](https://github.com/Yelp/detect-secrets): Detects hardcoded secrets in codebases and tracks baselines so new leaks are blocked.
- [ggshield](https://github.com/GitGuardian/ggshield): Scans code for hardcoded secrets as a command-line tool, pre-commit hook, or CI check.

## Dependencies and SBOM

Use these tools when you need to audit third-party packages for known flaws, automate updates, or build a software bill of materials.

- [OSV-Scanner](https://github.com/google/osv-scanner): Checks project dependencies against the OSV vulnerability database to flag packages with known flaws.
- [Renovate](https://github.com/renovatebot/renovate): Automates dependency updates across many package managers by opening pull requests on a schedule.
- [Dependabot Core](https://github.com/dependabot/dependabot-core): Core library that inspects dependency manifests and generates pull requests for security updates.
- [pip-audit](https://github.com/pypa/pip-audit): Audits Python environments and requirements files for known vulnerabilities and can apply fixes.
- [Safety](https://github.com/pyupio/safety): Scans Python dependencies for known security vulnerabilities and suggests safe package versions.
- [Retire.js](https://github.com/RetireJS/retire.js): Detects JavaScript libraries with known vulnerabilities and generates a software bill of materials.
- [npm Security Best Practices](https://github.com/lirantal/npm-security-best-practices): Guide covering practical habits for installing, configuring, and publishing npm packages safely.
- [npm Supply Chain Security Guide](https://github.com/bodadotsh/npm-security-best-practices): Continuously updated handbook on defending JavaScript projects against npm supply chain attacks.
- [npq](https://github.com/lirantal/npq): Checks npm packages for risk signals and known issues before installing them locally.
- [Syft](https://github.com/anchore/syft): Generates a software bill of materials from container images, archives, and local filesystems.
- [Dependency-Track](https://github.com/DependencyTrack/dependency-track): Monitors software bills of materials to track vulnerable third-party components across projects.
- [CVE Binary Tool](https://github.com/ossf/cve-bin-tool): Scans compiled binaries to detect embedded open-source libraries that contain known vulnerabilities.

## Static analysis (many languages)

Run these analyzers on your source code when your project uses multiple languages and you want to catch insecure patterns early.

- [Semgrep](https://github.com/semgrep/semgrep): Scans source code across many languages using readable pattern rules to find security bugs.
- [Semgrep Rules](https://github.com/semgrep/semgrep-rules): Community rule library used with Semgrep to detect common vulnerabilities across many frameworks.
- [Opengrep](https://github.com/opengrep/opengrep): Static code analysis engine for finding security bugs across multiple programming languages.
- [Bearer](https://github.com/Bearer/bearer): Static scanner that finds and prioritizes security and data privacy risks in source code.
- [CodeQL](https://github.com/github/codeql): Query libraries and analysis engine that search codebases for complex vulnerability patterns.
- [Automated Security Helper](https://github.com/awslabs/automated-security-helper): Orchestrator that runs multiple static analysis, dependency, and infrastructure scanners in one workflow.

## Static analysis by language

Choose a scanner from this group when you want deeper security checks built specifically for your programming language or mobile platform.

- [Bandit](https://github.com/PyCQA/bandit): Inspects Python source files to flag common security mistakes and unsafe library calls.
- [gosec](https://github.com/securego/gosec): Scans Go source code against security rules to catch unsafe coding patterns.
- [Brakeman](https://github.com/presidentbeef/brakeman): Static vulnerability scanner designed specifically for Ruby on Rails web applications.
- [njsscan](https://github.com/ajinabraham/njsscan): Static analyzer that detects insecure code patterns in Node.js server applications.
- [Security Code Scan](https://github.com/security-code-scan/security-code-scan): Detects common security vulnerability patterns in C# and VB.NET application code.
- [MobSF](https://github.com/MobSF/Mobile-Security-Framework-MobSF): Runs automated static and dynamic security analysis on Android, iOS, and Windows mobile apps.

## Containers and images

Use these tools when building or deploying Docker containers so you catch vulnerable packages, risky image layers, and weak daemon settings.

- [Trivy](https://github.com/aquasecurity/trivy): Scans container images, repositories, Kubernetes, and clouds for vulnerabilities, misconfigurations, secrets, and SBOMs.
- [Grype](https://github.com/anchore/grype): Scans container images and local filesystems to list known package vulnerabilities.
- [Docker Bench for Security](https://github.com/docker/docker-bench-security): Checks a Docker host and running containers against common production security practices.
- [Copacetic](https://github.com/project-copacetic/copacetic): Patches vulnerable operating system packages directly inside existing container images from the command line.

## Infrastructure as code and cloud

Use these scanners when you manage cloud accounts or write Terraform and YAML templates to stop misconfigurations before deployment.

- [Checkov](https://github.com/bridgecrewio/checkov): Scans infrastructure-as-code templates, containers, and open-source packages for cloud misconfigurations at build time.
- [KICS](https://github.com/Checkmarx/kics): Finds security flaws, compliance gaps, and misconfigurations in infrastructure-as-code files during development.
- [Prowler](https://github.com/prowler-cloud/prowler): Audits live cloud accounts against security and compliance checks across major cloud providers.
- [ThreatMapper](https://github.com/deepfence/ThreatMapper): Discovers and prioritizes vulnerabilities across running cloud workloads, containers, and hosts.

## Kubernetes and runtime

Use these tools when you deploy applications on Kubernetes and need to audit cluster manifests, benchmarks, and live runtime behavior.

- [kubesec](https://github.com/controlplaneio/kubesec): Analyzes Kubernetes resource manifests and scores them for common configuration security risks.
- [Kubescape](https://github.com/kubescape/kubescape): Scans Kubernetes manifests, CI pipelines, and live clusters for misconfigurations and compliance issues.
- [kube-bench](https://github.com/aquasecurity/kube-bench): Checks whether a Kubernetes cluster follows the CIS Kubernetes Benchmark security recommendations.
- [Falco](https://github.com/falcosecurity/falco): Monitors running containers and Linux hosts to alert on unexpected runtime behavior.

## Test a running app

Use these tools to probe live web apps, TLS configurations, and open ports, and run them only on systems you own or have written permission to test.

- [ZAP](https://github.com/zaproxy/zaproxy): Intercepting proxy and automated scanner that checks running web applications for common vulnerabilities.
- [testssl.sh](https://github.com/drwetter/testssl.sh): Command-line script that tests TLS and SSL ciphers, protocols, and flaws on any port.
- [is-website-vulnerable](https://github.com/lirantal/is-website-vulnerable): Checks a live website for publicly known vulnerabilities in its frontend JavaScript libraries.
- [Nuclei](https://github.com/projectdiscovery/nuclei): Template-driven vulnerability scanner that tests live web services and hosts using YAML checks.
- [Nuclei Templates](https://github.com/projectdiscovery/nuclei-templates): Community collection of YAML detection templates used by Nuclei to check for vulnerabilities.
- [Nmap](https://github.com/nmap/nmap): Network scanner that discovers reachable hosts, open ports, and running network services.
- [sqlmap](https://github.com/sqlmapproject/sqlmap): Automated testing tool that checks web endpoints for SQL injection flaws.
- [Dalfox](https://github.com/hahwul/dalfox): Automated parameter analyzer and scanner for detecting cross-site scripting flaws in web apps.
- [Interactsh](https://github.com/projectdiscovery/interactsh): Server and client tool for detecting out-of-band network callbacks during security tests.
- [SecLists](https://github.com/danielmiessler/SecLists): Collection of wordlists, usernames, paths, and test inputs used during authorized security testing.
- [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings): Reference collection of web application test payloads and checklists for authorized security assessments.

## CI and supply chain

Use these tools to lock down GitHub Actions workflows, sign release artifacts, and verify repository security settings in CI.

- [actionlint](https://github.com/rhysd/actionlint): Static checker that catches syntax mistakes and unsafe patterns in GitHub Actions workflows.
- [zizmor](https://github.com/zizmorcore/zizmor): Static security analyzer that detects injection risks and workflow flaws in GitHub Actions.
- [Harden-Runner](https://github.com/step-security/harden-runner): Monitors outbound network, file, and process activity inside GitHub Actions CI runners.
- [Legitify](https://github.com/Legit-Labs/legitify): Detects and fixes security misconfigurations across GitHub and GitLab repositories and organizations.
- [OpenSSF Scorecard](https://github.com/ossf/scorecard): Runs automated checks to measure security health and supply chain practices on repositories.
- [SLSA](https://github.com/slsa-framework/slsa): Security framework and levels for protecting build pipelines and proving software artifact provenance.
- [Cosign](https://github.com/sigstore/cosign): Signs and verifies container images and software binaries using cryptographic transparency logs.

## Databases and servers

Use these guides and tools when hardening Linux hosts, databases, HTTP headers, and web proxies before exposing servers online.

- [How To Secure A Linux Server](https://github.com/imthenachoman/How-To-Secure-A-Linux-Server): Step-by-step guide explaining how to harden a Linux server against common network attacks.
- [The Practical Linux Hardening Guide](https://github.com/trimstray/the-practical-linux-hardening-guide): Practical guide to configuring hardened production Linux systems using OpenSCAP and CIS standards.
- [Lynis](https://github.com/CISOfy/lynis): Audits Linux, macOS, and Unix systems to find configuration gaps and hardening opportunities.
- [Fail2ban](https://github.com/fail2ban/fail2ban): Watches server authentication logs and blocks IP addresses after repeated failed login attempts.
- [Helmet](https://github.com/helmetjs/helmet): Express middleware that sets protective HTTP response headers on Node.js web servers.
- [Splinter](https://github.com/supabase/splinter): Postgres linter that flags security misconfigurations and performance issues in database schemas.
- [Bytebase](https://github.com/bytebase/bytebase): Governance platform for reviewing database schema changes and controlling access across database engines.
- [BunkerWeb](https://github.com/bunkerity/bunkerweb): Self-hosted web application firewall and reverse proxy that filters malicious web traffic.
- [Wazuh](https://github.com/wazuh/wazuh): Security monitoring platform combining intrusion detection, log analysis, and endpoint alerts for servers.

## Manage secrets

Use these tools when you need to encrypt configuration files, store application secrets centrally, or automate internal TLS certificates.

- [SOPS](https://github.com/getsops/sops): Encrypts YAML, JSON, and environment files so secrets can live safely in git.
- [Infisical](https://github.com/Infisical/infisical): Self-hosted platform for storing and syncing application secrets, certificates, and access policies.
- [step-ca](https://github.com/smallstep/certificates): Private certificate authority and ACME server for automating internal TLS and SSH certificates.

## Track findings

Use these platforms once you run several scanners and need one dashboard to deduplicate alerts and track fixes.

- [DefectDojo](https://github.com/DefectDojo/django-DefectDojo): Vulnerability management platform that imports, deduplicates, and tracks findings from many security scanners.
- [ArcherySec](https://github.com/archerysec/archerysec): Vulnerability management tool that collects and tracks scan reports across apps and infrastructure.

## AI and LLM apps

Use these standards and tools when building apps with language models or coding agents to reduce prompt injection, data leaks, and unsafe actions.

- [OWASP Top 10 for LLM Apps](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications): Guide describing the ten most common security risks in large language model applications.
- [promptfoo](https://github.com/promptfoo/promptfoo): Evaluates and red-teams prompts, agents, and retrieval pipelines for security and safety flaws.
- [garak](https://github.com/NVIDIA/garak): Automated scanner that probes large language models for prompt injection and unsafe outputs.
- [SkillSpector](https://github.com/NVIDIA/SkillSpector): Scans AI agent skills to detect prompt injection, data exfiltration, and malicious patterns.
- [nono](https://github.com/nolabs-ai/nono): Runtime sandbox that isolates AI agents to restrict their access during execution.
- [Tirith](https://github.com/sheeki03/tirith): Terminal guard for developers and AI agents that intercepts risky shell commands and spoofing.
- [PasteGuard](https://github.com/sgasser/pasteguard): Local privacy proxy that keeps private data out of AI chats, APIs, and coding agents.

## Practice on broken apps on purpose

Run these intentionally vulnerable applications locally when you want hands-on practice finding and understanding security bugs safely.

- [OWASP Juice Shop](https://github.com/juice-shop/juice-shop): Intentionally insecure web storefront built by OWASP for learning application security flaws.
- [DVWA](https://github.com/digininja/DVWA): Deliberately vulnerable PHP and MySQL web application designed for practicing web security basics.
- [OWASP Mutillidae II](https://github.com/webpwnized/mutillidae): Deliberately vulnerable web application providing guided targets for hands-on web security training.
- [OWASP WrongSecrets](https://github.com/OWASP/wrongsecrets): Vulnerable training app with challenges showing how not to store and handle secrets.
- [vAPI](https://github.com/roottusk/vapi): Self-hosted vulnerable API with exercises modeled on the OWASP API Top 10 flaws.
- [Kubernetes Goat](https://github.com/madhuakula/kubernetes-goat): Intentionally vulnerable Kubernetes cluster playground for learning how container and cluster bugs happen.
- [CI/CD Goat](https://github.com/cider-security-research/cicd-goat): Deliberately vulnerable CI/CD lab environment for practicing build pipeline security through guided challenges.

## More lists

Browse these curated directories when you want a broader catalog of security tools, articles, or specialty topics.

- [Awesome Security](https://github.com/sbilly/awesome-security): Curated directory of security software, libraries, books, and introductory learning resources.
- [Awesome Web Security](https://github.com/qazbnm456/awesome-web-security): Curated collection of web application security articles, references, and learning tools.
- [Static Analysis](https://github.com/analysis-tools-dev/static-analysis): Curated directory of static analysis tools and linters for many languages and config files.
- [Awesome DevSecOps](https://github.com/jakob-pennington/awesome-devsecops): Curated list of DevSecOps tools, workflows, and security automation resources.
- [Awesome Threat Modelling](https://github.com/hysnsec/awesome-threat-modelling): Curated list of books, courses, tools, and workshops for learning threat modeling.
- [My Arsenal of AWS Security Tools](https://github.com/toniblyx/my-arsenal-of-aws-security-tools): Directory of open-source tools for auditing, hardening, and monitoring AWS cloud environments.
- [Ultimate Awesome](https://github.com/andrew/ultimate-awesome): Daily-updated index of curated GitHub topic lists across software engineering and security.
