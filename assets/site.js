// Purpose: the page's scripts. Loaded by _layouts/default.html, after the page.
// Two independent parts:
//  1. the light/dark theme button;
//  2. dressing up each section: group() wraps every "###" entry in an <article>,
//     card() turns it into a project card if it has a field list. Otherwise the
//     section becomes a timeline or a tag list. el(), chips() and splitList()
//     are small helpers for both.

// Theme button. Without a choice, the page follows the system setting.
document.getElementById("theme").addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

// The rest turns the plain Markdown of content/ into cards, tags and a
// timeline. It looks at the shape of each entry, not at section names.
const fields = JSON.parse(document.body.dataset.fields);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function chips(items) {
  const list = el("ul", "chips");
  items.filter(Boolean).forEach((item) => list.append(el("li", "", item)));
  return list;
}

// "a, b (c, d)" -> ["a", "b (c, d)"]
const splitList = (text) => text.split(/,\s*(?![^()]*\))/).map((s) => s.trim());

// Wrap each "###" title and what follows it in an <article>.
function group(section) {
  let article = null;
  [...section.children].forEach((node) => {
    if (node.tagName === "H3") {
      article = el("article");
      node.before(article);
    }
    if (node.classList.contains("currently")) article = null;
    if (article) article.append(node);
  });
  return [...section.querySelectorAll("article")];
}

// An entry that starts with "- Summary: ..., - Tags: ..." is a project.
// Read the list into values first, and give up (return false) on any unknown
// field, so an ordinary list is left as it is. Only then rebuild the entry.
function card(article) {
  const list = article.querySelector(":scope > h3 + ul");
  if (!list) return false;
  const values = {};
  for (const item of list.children) {
    const match = item.textContent.match(/^\s*([^:]+?)\s*:\s*(.*)$/s);
    if (!match) return false;
    // "Repository_text" holds the link text of "Repository".
    const label = match[1].replace(/_text$/, "");
    const key = Object.keys(fields).find((k) => fields[k] === label);
    if (!key) return false;
    values[label === match[1] ? key : key + "_text"] = match[2].trim();
  }
  list.remove();

  // Drop "####" titles with nothing under them.
  article.querySelectorAll("h4").forEach((h) => {
    const next = h.nextElementSibling;
    if (!next || next.tagName === "H4") h.remove();
  });

  const title = article.querySelector("h3");
  const top = [];
  if (values.summary) top.push(el("p", "summary", values.summary));
  if (values.status) top.push(el("p", "status", values.status));
  if (values.tags) top.push(chips(splitList(values.tags)));
  if (values.image) {
    const img = el("img");
    img.src = values.image;
    img.alt = title.textContent;
    top.push(img);
  }
  title.after(...top);

  const links = el("p", "buttons");
  for (const key of ["repository", "demo"]) {
    if (!/^(https?:\/\/|\/)/.test(values[key] || "")) continue;
    const a = el("a", "button", values[key + "_text"] || fields[key]);
    a.href = values[key];
    links.append(a);
  }
  if (links.children.length) article.append(links);
  article.classList.add("card");
  return true;
}

document.querySelectorAll("main section").forEach((section) => {
  const articles = group(section);
  if (!articles.length) return;
  if (articles.map(card).some(Boolean)) return;

  if (articles.some((a) => a.querySelector("h3 + p > em:only-child"))) {
    section.classList.add("timeline");
  } else if (articles.every((a) => a.children.length === 2 && a.lastElementChild.tagName === "P")) {
    section.classList.add("skills");
    articles.forEach((a) => a.lastElementChild.replaceWith(chips(splitList(a.lastElementChild.textContent))));
  }
});

// A link to "#section" opened directly: go there again once the layout is final.
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
