# Contributing

Suggest a repository with a pull request or an issue.

A repository fits when:

- It helps with architecture, best practices, security or performance of a real project.
- It is public, not archived, and documented in English.
- You have used it or read it. Say in one line what it does well.

How to add it:

1. Put it in one file in `lists/`, under the heading that fits best.
2. Use this format: `- [Name](https://github.com/owner/repo): one plain sentence on what it does.`
3. Run the link check: `GITHUB_TOKEN=$(gh auth token) node tools/check-links.mjs`

Security tools must help people protect their own projects. Malware, phishing kits and spyware are not accepted.
