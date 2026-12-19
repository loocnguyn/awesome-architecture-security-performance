---
name: project-review
description: Review a web or mobile backend project for architecture, security and performance problems using written checklists. Use when asked to audit, review or harden a whole project, or to check it before launch.
---

# Project review

The checklists are in this repository. Read the ones that match the request:

- [Architecture](../../checklists/architecture.md)
- [Security](../../checklists/security.md)
- [Performance](../../checklists/performance.md)

If this file was copied without them, read them at https://github.com/loocnguyn/awesome-architecture-security-performance/tree/main/checklists

## Steps

1. Find out what the project is: language, framework, database, how it is deployed, and which checklist groups do not apply.
2. Check the items marked **Must** first, then the rest. Look in the code and configuration for proof. Do not guess.
3. Give each item one result: pass, fail, does not apply, or could not check. Every pass and fail needs a file and line, or the command that shows it.
4. Never print a secret you find. Name the file and line, and say that the key must be replaced.
5. Only read. Do not change code, install tools, or send requests to a live system unless the user asks for it.

## Report

Start with the failed **Must** items, most harmful first. For each one: what is wrong, where, what can happen, and the smallest fix.
Then list the other failures in one line each, and end with what could not be checked and why.
