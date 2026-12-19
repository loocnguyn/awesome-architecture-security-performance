// Checks every GitHub link in the Markdown files: the repository exists, is not archived and has not moved.
// Also checks links between files, and that no repository is listed twice in one list.
// Run: GITHUB_TOKEN=$(gh auth token) node tools/check-links.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const files = readdirSync('.', { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.md') && !f.startsWith('.git/'));
const problems = [];
const repos = new Map();

for (const file of files) {
  const text = readFileSync(file, 'utf8').replace(/`[^`\n]+`/g, ''); // links inside code are examples
  const listed = new Set();
  for (const [, url] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const repo = url.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/)?.[1];
    if (repo) repos.set(repo, [...(repos.get(repo) ?? []), file]);
    else if (!/^(https?:|mailto:|#)/.test(url) && !existsSync(join(dirname(file), url.split('#')[0])))
      problems.push(`${file}: missing file ${url}`);
  }
  if (file.startsWith('lists/'))
    for (const [, repo] of text.matchAll(/^- \[[^\]]+\]\(https:\/\/github\.com\/([^)]+)\)/gm)) {
      if (listed.has(repo.toLowerCase())) problems.push(`${file}: ${repo} is listed twice`);
      listed.add(repo.toLowerCase());
    }
}

const names = [...repos.keys()];
for (let i = 0; i < names.length; i += 50) {
  const part = names.slice(i, i + 50);
  const query = part.map((name, n) => {
    const [owner, repo] = name.split('/');
    return `r${n}: repository(owner: "${owner}", name: "${repo}") { nameWithOwner isArchived }`;
  });
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'user-agent': 'check-links' },
    body: JSON.stringify({ query: `{ ${query.join(' ')} }` }),
  });
  const { data, message } = await res.json();
  if (!data) throw new Error(`GitHub API: ${res.status} ${message ?? ''}`);
  part.forEach((name, n) => {
    const found = data[`r${n}`];
    const where = repos.get(name).join(', ');
    if (!found) problems.push(`${where}: ${name} does not exist`);
    else if (found.isArchived) problems.push(`${where}: ${name} is archived`);
    else if (found.nameWithOwner.toLowerCase() !== name.toLowerCase())
      problems.push(`${where}: ${name} moved to ${found.nameWithOwner}`);
  });
}

console.log(`${files.length} files, ${names.length} repositories checked`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
