// Builds the website in dist/ from README.md, checklists/ and lists/. No dependencies. Fails when a line cannot be read.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { blocks, escape, inline } from "./markdown.mjs";

const REPO = "https://github.com/loocnguyn/awesome-architecture-security-performance";
const RAW = "https://raw.githubusercontent.com/loocnguyn/awesome-architecture-security-performance/main";
const BASE = "/awesome-architecture-security-performance";
const SITE = `https://loocnguyn.github.io${BASE}`;
const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8").replaceAll("\r\n", "\n");
const link = (href) => (/^(https?:|#)/.test(href) ? href : `${REPO}/blob/main/${href.replace(/^(\.\.\/)+/, "")}`);
const anchor = (title) => title.toLowerCase().replaceAll(/[^\w ]/g, "").replaceAll(" ", "-");

// README.md holds the order, the item counts and the short descriptions.
const readme = read("README.md");
const rows = (folder) =>
  [...readme.matchAll(/^\| \[(.+?)\]\((checklists|lists)\/([\w-]+)\.md\) \| (\d+) \| (.+?) \|$/gm)].filter((row) => row[2] === folder);

function groups(path, marker, parse) {
  const result = [];
  let parent = "";
  for (const line of read(path).split("\n")) {
    const heading = line.match(/^(##|###) (.+)/);
    if (heading) {
      if (heading[1] === "##") parent = heading[2];
      result.push({ title: heading[1] === "##" ? parent : `${parent}: ${heading[2]}`, items: [] });
    } else if (line.startsWith("- ")) {
      const match = line.match(marker);
      if (!match) throw new Error(`${path}: cannot read "${line}"`);
      result.at(-1).items.push(parse(match));
    }
  }
  return result.filter((group) => group.items.length);
}
const count = (list) => list.reduce((sum, group) => sum + group.items.length, 0);
function checked(kind, [, name, , slug, total, line], marker, parse) {
  const found = groups(`${kind}/${slug}.md`, marker, parse);
  if (count(found) !== Number(total)) throw new Error(`${kind}/${slug}.md has ${count(found)} items, README.md says ${total}`);
  return { name, slug, line, total: Number(total), groups: found };
}

// The first sentence says what must be true. The rest says why, or how to check it.
const checklists = rows("checklists").map((row) =>
  checked("checklists", row, /^- \[ \] (\*\*Must\*\* )?(.+)$/, ([, must, text]) => {
    const [, rule, why = ""] = text.match(/^(.+?\.)(?: (?=[A-Z`[])(.*))?$/);
    return { must: Boolean(must), rule, why, id: createHash("sha256").update(rule).digest("hex").slice(0, 10) };
  }),
);
const lists = rows("lists").map((row) =>
  checked("lists", row, /^- \[(.+?)\]\((https:\/\/[^)]+)\): (.+)$/, ([, name, href, text]) => ({ name, href, text })),
);
if (checklists.length !== 3 || lists.length !== 4) throw new Error("README.md: a checklist or a list is missing");

function page({ title, description, path, body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${SITE}${path}">
<link rel="icon" href="${BASE}/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${BASE}/style.css">
</head>
<body>
<header class="top"><div class="wrap">
<a class="brand" href="${BASE}/">Project Checklists</a>
<nav><a href="${BASE}/tools/">Tools</a><a href="${BASE}/#scan">Scan</a><a href="${REPO}">GitHub</a></nav>
</div></header>
<main class="wrap">
${body}
</main>
<footer class="wrap">
<p>Free to use, CC0. <a href="${REPO}/blob/main/CONTRIBUTING.md">Add a tool or a check</a>.</p>
</footer>
<script src="${BASE}/app.js" defer></script>
</body>
</html>
`;
}
const block = (title, text) =>
  `<div class="query"><div class="bar"><p>${title}</p><button type="button" class="copy" data-copy>Copy</button></div><pre tabindex="0"><code>${escape(text)}</code></pre></div>`;

const all = checklists.reduce((sum, c) => sum + c.total, 0);
const tools = lists.reduce((sum, l) => sum + l.total, 0);
const scanners = readme.match(/^## Scan it automatically\n([\s\S]+?)(?=^## )/m)?.[1];
if (!scanners) throw new Error('README.md: section "Scan it automatically" is missing');

const home = page({
  title: "Project Checklists: architecture, security and performance",
  description: `${all} checks for a web or mobile backend, a free scan for GitHub, and ${tools} tools and examples.`,
  path: "/",
  body: `<h1>Check your project before your users do</h1>
<p class="lede">${all} things to look at in a web or mobile backend. Start with the ones marked Must: they hurt most when missed. Your ticks stay in this browser.</p>
<div class="lists">${checklists.map((c) => `<a class="list" href="${BASE}/${c.slug}/" data-ids="${c.groups.flatMap((g) => g.items.map((i) => i.id)).join(" ")}"><h2>${escape(c.name)}</h2><p>${inline(c.line, link)}</p><p class="left"><span>${c.total} checks</span>, ${c.groups.flatMap((g) => g.items).filter((i) => i.must).length} are Must</p></a>`).join("")}</div>
<section class="prose" id="scan"><h2>Scan it automatically</h2>${blocks(scanners, link)}
${block("Add the scan to your repository", `curl --create-dirs -fsSLo .github/workflows/scan.yml ${RAW}/.github/workflows/scan.yml`)}</section>
<section class="prose"><h2>Find a tool or an example</h2>
<p>${tools} repositories, each with one line on what it does.</p>
<ul class="plain">${lists.map((l) => `<li><a href="${BASE}/tools/#${l.slug}">${escape(l.name)}</a> ${l.total}</li>`).join("")}</ul></section>
<section class="prose"><h2>Let an AI agent check it</h2>
${block("Paste this into your agent", `Read ${RAW}/skills/project-review/SKILL.md\nand follow it to review this project.`)}</section>`,
});

const checklistPage = (c) => page({
  title: `${c.name} checklist for a web or mobile backend`,
  description: `${c.total} checks: ${c.line.toLowerCase()}.`,
  path: `/${c.slug}/`,
  body: `<nav class="tabs" aria-label="Checklists">${checklists.map((o) => `<a href="${BASE}/${o.slug}/"${o === c ? ' aria-current="page"' : ""}>${escape(o.name)}</a>`).join("")}</nav>
<h1>${escape(c.name)} checklist</h1>
<div class="progress" hidden><p role="status"></p><progress max="${c.total}" value="0" aria-label="Checks done"></progress>
<label><input type="checkbox" id="must"> Only Must</label><button type="button" class="copy" id="todo">Copy what is left</button><button type="button" class="copy" id="reset">Clear ticks</button></div>
<div class="checks">${c.groups.map((g) => `<section id="${anchor(g.title)}"><h2>${escape(g.title)}</h2>${g.items.map((i) => `<div class="check${i.must ? " must" : ""}"><input type="checkbox" id="c-${i.id}" autocomplete="off"><div><label for="c-${i.id}">${i.must ? "<strong>Must</strong> " : ""}${inline(i.rule.replaceAll(/\[([^\]]+)\]\([^)]+\)/g, "$1"), link)}</label>${why(i)}</div></div>`).join("")}</section>`).join("\n")}</div>`,
});
// A link inside a label would tick the box, so links of the first sentence move below it.
const why = ({ rule, why: text }) => {
  const links = [...rule.matchAll(/\[[^\]]+\]\([^)]+\)/g)].map((m) => m[0]);
  const all = [text, links.length ? `See ${links.join(", ")}.` : ""].filter(Boolean).join(" ");
  return all ? `<p>${inline(all, link)}</p>` : "";
};

const toolsPage = page({
  title: `${tools} tools and examples for architecture, security and performance`,
  description: "Scanners, profilers, load testers, reference apps and style guides, each with one line on what it does.",
  path: "/tools/",
  body: `<h1>Tools and examples</h1>
<div class="search" hidden><label for="find">What do you need?</label><input id="find" type="search" placeholder="secrets, load test, postgres, go" autocomplete="off"><p id="found" role="status"></p></div>
${lists.map((l) => `<section class="tools" id="${l.slug}"><h2>${escape(l.name)}</h2>${l.groups.map((g) => `<div class="group"><h3>${escape(g.title)}</h3><ul>${g.items.map((t) => `<li><a href="${escape(t.href)}">${escape(t.name)}</a> <span>${inline(t.text, link)}</span></li>`).join("")}</ul></div>`).join("")}</section>`).join("\n")}`,
});

// Every internal link must lead to a page, and every #anchor to an element.
const pages = new Map([["/", home], ...checklists.map((c) => [`/${c.slug}/`, checklistPage(c)]), ["/tools/", toolsPage]]);
for (const [from, html] of pages) {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) throw new Error(`${from}: two elements share an id`);
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (/^https?:/.test(href) || /\.(svg|css)$/.test(href)) continue;
    const [path, hash] = href.split("#");
    const target = pages.get(path ? path.replace(BASE, "") : from);
    if (!target || (hash && !target.includes(`id="${hash}"`))) throw new Error(`${from}: dead link ${href}`);
  }
}

const dist = new URL("dist/", root);
rmSync(dist, { recursive: true, force: true });
cpSync(new URL("site/", root), dist, { recursive: true });
for (const [path, html] of pages) {
  mkdirSync(new URL(`.${path}`, dist), { recursive: true });
  writeFileSync(new URL(`.${path}index.html`, dist), html);
}
console.log(`Built ${pages.size} pages: ${all} checks, ${tools} tools.`);
