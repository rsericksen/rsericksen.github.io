/* PORTAL MAINTENANCE
   On the homepage, WM.open("resume") swaps that window into view (home.js does
   the swapping), and anything that isn't a section opens as a small floating window. */
const WM = (() => {
  const open_ = new Map(); // id -> { el, task, back }
  let z = 8000;

  function close(id) {
    const w = open_.get(id);
    if (!w) return;
    w.el.dispatchEvent(new Event("winclose"));
    w.el.remove();
    w.task.remove();
    open_.delete(id);
    if (w.back?.isConnected) w.back.focus({ preventScroll: true });
  }
  function front(id) {
    if (z > 8900) { z = 8000; for (const w of open_.values()) w.el.style.zIndex = z; }
    for (const [k, w] of open_) { w.el.classList.toggle("active", k === id); w.task.setAttribute("aria-pressed", k === id); }
    open_.get(id).el.style.zIndex = ++z;
  }
  function keepOnScreen(el, x = el.offsetLeft, y = el.offsetTop) {
    const bar = document.getElementById("taskbar").offsetHeight;
    el.style.left = Math.max(0, Math.min(x, document.documentElement.clientWidth - el.offsetWidth)) + "px";
    el.style.top = Math.max(0, Math.min(y, innerHeight - bar - el.offsetHeight)) + "px";
  }

  function popup(id, app) {
    close(id);
    const bar = h("header", { class: "titlebar" }, icon(app.icon), h("h2", { id: "pop-title-" + id }, app.title),
      h("div", { class: "controls" }, h("button", { type: "button", "aria-label": "Close", html: GLYPHS.close, onclick: () => close(id) })));
    const body = h("div", { class: "win-body" });
    const el = h("section", { class: "window popup", id: "pop-" + id, role: "dialog", tabindex: "-1", "aria-labelledby": "pop-title-" + id, style: `width:${app.w}rem;height:${app.h}rem` }, bar, body);
    const task = h("button", { type: "button", title: app.title, onclick: () => { front(id); el.focus(); } }, icon(app.icon), h("span", {}, app.title));

    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest(".controls")) return;
      e.preventDefault();
      const dx = e.clientX - el.offsetLeft, dy = e.clientY - el.offsetTop;
      const move = (ev) => keepOnScreen(el, ev.clientX - dx, ev.clientY - dy);
      bar.setPointerCapture(e.pointerId);
      bar.addEventListener("pointermove", move);
      bar.addEventListener("lostpointercapture", () => bar.removeEventListener("pointermove", move), { once: true });
    });
    el.addEventListener("pointerdown", () => front(id), true);
    el.addEventListener("keydown", (e) => { if (e.key === "Escape") close(id); });

    open_.set(id, { el, task, back: document.activeElement });
    document.body.append(el);
    document.getElementById("tasks").append(task);
    app.render(body, el);
    const shift = (open_.size - 1) * 24;
    keepOnScreen(el, (innerWidth - el.offsetWidth) / 2 + shift, (innerHeight - el.offsetHeight) * 0.35 + shift);
    front(id);
    (body.querySelector("[data-focus]") || el).focus({ preventScroll: true });
  }

  function open(id) {
    const section = document.querySelector(`#sections > #${id}`);
    if (!section) return popup(id, APPS[id]);
    if (location.hash === "#" + id) section.scrollIntoView();
    else location.hash = id; // a real link, so the Back button works
  }

  addEventListener("resize", () => { for (const w of open_.values()) keepOnScreen(w.el); });
  return { open, popup, close, relayout() {} };
})();
