/* THE TOOL SHED. Shared by both pages. One hammer, extremely well used. */

// Small DOM helper. Strings become text, never markup.
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === "html") el.innerHTML = v; // only used with our own icon markup
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...kids.flat(3).filter((k) => k != null && k !== false));
  return el;
}
const icon = (name) => h("template", { html: ICONS(name) }).content.firstChild;

// Title bar button symbols
const GLYPHS = Object.fromEntries(Object.entries({ min: "M1 8h6v2H1z", max: "M0 0h10v10H0zM1 2v7h8V2z", restore: "M3 0h7v7H8v3H0V3h3zM4 2v1h4v3h1V2zM1 5v4h6V5z", close: "M0 1h2v1h1v1h1v1h2V3h1V2h1V1h2v1H9v1H8v1H7v2h1v1h1v1h1v1H8V8H7V7H6V6H4v1H3v1H2v1H0V8h1V7h1V6h1V4H2V3H1V2H0z" })
  .map(([name, d]) => [name, `<svg viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`]));
