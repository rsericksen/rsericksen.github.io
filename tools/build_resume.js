#!/usr/bin/env node
/* THE SCRIBE. Never sleeps, never complains, copies one resume forever.
   Writes a plain HTML copy of the resume into index.html, for visitors and
   search engines that don't run JavaScript. Run it after editing js/content.js:

     node tools/build_resume.js            update index.html
     node tools/build_resume.js --check    only say whether it's up to date */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Stands in for the h() in js/dom.js, making text instead of page elements
const h = (tag, props, ...kids) => ({
  append(...more) { kids.push(...more); },
  toString() {
    const attrs = Object.entries(props || {}).filter(([, v]) => v != null && v !== false).map(([k, v]) => ` ${k}="${esc(v)}"`).join("");
    const inner = kids.flat(3).filter((k) => k != null && k !== false).map((k) => (typeof k === "object" ? String(k) : esc(k))).join("");
    return `<${tag}${attrs}>${inner}</${tag}>`;
  },
});
const resume = new Function("h", `${read("js/content.js")}\n${read("js/apps.js")}\nreturn resumeDoc();`)(h);

const page = read("index.html"), spot = /(<article id="print-resume"[^>]*>)[\s\S]*?(<\/article>)/;
if (!spot.test(page)) throw new Error('index.html has no <article id="print-resume">');
const next = page.replace(spot, (_, open, close) => `${open}\n${resume.join("\n")}\n${close}`);
if (next === page) console.log("The resume in index.html is up to date.");
else if (process.argv.includes("--check")) { console.log("Out of date. Run: node tools/build_resume.js"); process.exitCode = 1; }
else { fs.writeFileSync(path.join(root, "index.html"), next); console.log("Updated the resume in index.html."); }
