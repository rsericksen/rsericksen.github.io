/* THE WINDOW MANAGER. Level 98. Has seen every way a window can be dragged off
   the edge of a screen, and has put every one of them back without complaint.
   Handles opening, focusing, moving, resizing, minimising. */

const WM = (() => {
  const desktop = document.getElementById("desktop");
  const tasks = document.getElementById("tasks");
  const compactQuery = matchMedia("(max-width: 640px), (max-height: 480px)");
  const wins = new Map(); // id -> { el, task, app, box, min, max }
  let active = null;
  let z = 10;

  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const compact = () => compactQuery.matches;

  // w.box is where the visitor put the window. What we draw is that box
  // fitted to the current desktop, so it comes back when the browser grows.
  function place(w, loose) {
    const s = w.el.style;
    if (w.max) return Object.assign(s, { left: 0, top: 0, width: "100%", height: "100%" });
    const dw = desktop.clientWidth, dh = desktop.clientHeight;
    const width = Math.min(w.box.w, dw), height = Math.min(w.box.h, dh);
    const x = loose ? clamp(w.box.x, 80 - width, dw - 80) : clamp(w.box.x, 0, dw - width);
    const y = loose ? clamp(w.box.y, 0, dh - 30) : clamp(w.box.y, 0, dh - height);
    Object.assign(s, { left: x + "px", top: y + "px", width: width + "px", height: height + "px" });
    w.shown = { x, y, w: width, h: height };
  }

  function sync() {
    for (const [id, w] of wins) {
      w.el.classList.toggle("active", id === active);
      w.task.setAttribute("aria-pressed", id === active);
      w.el.hidden = w.min;
    }
    const url = active ? "#" + active : location.pathname + location.search;
    try { history.replaceState(null, "", url); } catch { /* some file:// setups refuse */ }
  }

  function focus(id) {
    const w = wins.get(id);
    if (!w) return;
    w.min = false;
    w.el.style.zIndex = ++z;
    active = id;
    sync();
    if (!w.el.contains(document.activeElement)) w.el.focus({ preventScroll: true });
  }

  function focusTop() {
    const next = [...wins].filter(([, w]) => !w.min).sort((a, b) => b[1].el.style.zIndex - a[1].el.style.zIndex)[0];
    active = null;
    if (next) focus(next[0]);
    else { sync(); document.getElementById("start-button").focus({ preventScroll: true }); }
  }

  function minimize(id) { wins.get(id).min = true; focusTop(); }

  function close(id) {
    const w = wins.get(id);
    if (!w) return;
    w.el.dispatchEvent(new Event("winclose"));
    w.el.remove();
    w.task.remove();
    wins.delete(id);
    focusTop();
  }

  function toggleMax(id) {
    const w = wins.get(id);
    if (compact()) return;
    w.max = !w.max;
    w.el.classList.toggle("maximized", w.max);
    const b = w.el.querySelector('[data-act="max"]');
    b.innerHTML = GLYPHS[w.max ? "restore" : "max"];
    b.setAttribute("aria-label", w.max ? "Restore" : "Maximize");
    place(w);
  }

  // One pointer handler does both moving (dir = "") and resizing.
  function drag(w, dir, e) {
    if (e.button !== 0 || w.max || compact()) return;
    e.preventDefault();
    const target = e.currentTarget, from = { ...w.shown }, x0 = e.clientX, y0 = e.clientY;
    const minW = 22 * rem(), minH = 15 * rem();
    w.box = { ...from };
    target.setPointerCapture(e.pointerId);
    const move = (ev) => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0, b = w.box;
      if (!dir) { b.x = from.x + dx; b.y = from.y + dy; }
      if (dir.includes("e")) b.w = Math.max(minW, from.w + dx);
      if (dir.includes("s")) b.h = Math.max(minH, from.h + dy);
      if (dir.includes("w")) { b.w = Math.max(minW, from.w - dx); b.x = from.x + from.w - b.w; }
      if (dir.includes("n")) { b.h = clamp(from.h - dy, minH, from.y + from.h); b.y = from.y + from.h - b.h; }
      place(w, true);
    };
    const end = () => {
      target.removeEventListener("pointermove", move);
      w.box = { ...w.shown };
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("lostpointercapture", end, { once: true });
  }

  function open(id) {
    const app = APPS[id];
    if (!app) return;
    if (wins.has(id)) return focus(id);

    const btn = (act, label, fn) => h("button", { type: "button", "data-act": act, "aria-label": label, html: GLYPHS[act], onclick: fn });
    const bar = h("header", { class: "titlebar" }, icon(app.icon), h("h2", { id: "title-" + id }, app.title),
      h("div", { class: "controls" },
        btn("min", "Minimize", () => minimize(id)), btn("max", "Maximize", () => toggleMax(id)), btn("close", "Close", () => close(id))));
    const body = h("div", { class: "win-body" });
    const el = h("section", { class: "window", id: "win-" + id, tabindex: "-1", "aria-labelledby": "title-" + id }, bar, body);
    const task = h("button", { type: "button", title: app.title, onclick: () => (active === id ? minimize(id) : focus(id)) }, icon(app.icon), h("span", {}, app.title));

    const r = rem(), dw = desktop.clientWidth, dh = desktop.clientHeight, n = wins.size;
    const width = Math.min(app.w * r, dw), height = Math.min(app.h * r, dh);
    const w = { el, task, min: false, max: false, box: {
      w: width, h: height,
      x: Math.min(Math.max(10 * r, (dw - width) * 0.42) + n * 2.6 * r, dw - width),
      y: Math.min(Math.max(1 * r, (dh - height) * 0.35) + n * 2.6 * r, dh - height),
    } };

    for (const d of ["n", "s", "e", "w", "ne", "nw", "se", "sw"])
      el.append(h("div", { class: "grip " + d, onpointerdown: (e) => drag(w, d, e) }));
    bar.addEventListener("pointerdown", (e) => { if (!e.target.closest(".controls")) drag(w, "", e); });
    bar.addEventListener("dblclick", (e) => { if (!e.target.closest(".controls")) toggleMax(id); });
    el.addEventListener("pointerdown", () => { if (active !== id) focus(id); }, true);
    el.addEventListener("focusin", () => { if (active !== id && !w.min) focus(id); });

    wins.set(id, w);
    desktop.append(el);
    tasks.append(task);
    app.render(body, el);
    place(w);
    focus(id);
  }

  function relayout() {
    document.documentElement.classList.toggle("compact", compact());
    for (const w of wins.values()) place(w);
  }
  new ResizeObserver(relayout).observe(desktop);
  compactQuery.addEventListener("change", relayout);
  relayout();

  return { open, close, compact, relayout };
})();
