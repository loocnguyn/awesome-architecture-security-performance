const copyText = async (button, text, fallback) => {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch {
    button.textContent = fallback();
  }
  setTimeout(() => (button.textContent = label), 2500);
};
for (const button of document.querySelectorAll("[data-copy]")) {
  const code = button.closest(".query").querySelector("code");
  button.addEventListener("click", () =>
    copyText(button, code.textContent, () => {
      getSelection().selectAllChildren(code);
      return "Press Ctrl+C";
    }),
  );
}

// Ticks are kept in this browser only. Private windows can refuse storage, and then they last until the page closes.
const KEY = "project-checklists";
let done = new Set();
try {
  done = new Set(JSON.parse(localStorage.getItem(KEY)) ?? []);
} catch {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify([...done]));
  } catch {}
};

for (const list of document.querySelectorAll("[data-ids]")) {
  const ids = list.dataset.ids.split(" ");
  const ticked = ids.filter((id) => done.has(id)).length;
  if (ticked) list.querySelector(".left span").textContent = `${ticked} of ${ids.length} done`;
}

const bar = document.querySelector(".progress");
if (bar) {
  bar.hidden = false;
  const boxes = [...document.querySelectorAll(".check input")];
  const must = bar.querySelector("#must");
  const id = (box) => box.id.slice(2);
  const show = () => {
    const ticked = boxes.filter((box) => box.checked).length;
    bar.querySelector("p").textContent = `${ticked} of ${boxes.length} done`;
    bar.querySelector("progress").value = ticked;
    bar.querySelector("#reset").hidden = !ticked;
  };
  for (const box of boxes) {
    box.checked = done.has(id(box));
    box.addEventListener("change", () => {
      box.checked ? done.add(id(box)) : done.delete(id(box));
      save();
      show();
    });
  }
  must.addEventListener("change", () => {
    const checks = document.querySelector(".checks");
    checks.classList.toggle("only-must", must.checked);
    for (const section of checks.children) section.hidden = must.checked && !section.querySelector(".must");
  });
  bar.querySelector("#reset").addEventListener("click", () => {
    if (!confirm("Clear every tick on this checklist?")) return;
    for (const box of boxes) {
      box.checked = false;
      done.delete(id(box));
    }
    save();
    show();
  });
  bar.querySelector("#todo").addEventListener("click", (event) => {
    const left = boxes.filter((box) => !box.checked && (!must.checked || box.closest(".must")));
    copyText(event.target, left.map((box) => `- [ ] ${box.labels[0].textContent.trim()}`).join("\n"), () => "Could not copy");
  });
  show();
}

const find = document.querySelector("#find");
if (find) {
  find.closest(".search").hidden = false;
  const items = [...document.querySelectorAll(".tools li")].map((el) => ({
    el,
    text: [el, el.closest(".group").querySelector("h3"), el.closest(".tools").querySelector("h2")].map((e) => e.textContent).join(" ").toLowerCase(),
  }));
  const update = () => {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
    // Short words such as "go" match whole words only, so they do not find "Django".
    const has = (text, word) => (word.length > 2 ? text.includes(word) : text.split(/[^a-z0-9+#]+/).includes(word));
    let shown = 0;
    for (const { el, text } of items) if (!(el.hidden = !words.every((word) => has(text, word)))) shown++;
    for (const box of document.querySelectorAll(".group, .tools")) box.hidden = !box.querySelector("li:not([hidden])");
    document.querySelector("#found").textContent = !words.length ? `${items.length} repositories` : shown ? `${shown} found` : "Nothing found. Try one word, such as a language or a database.";
  };
  find.addEventListener("input", update);
  update();
}
