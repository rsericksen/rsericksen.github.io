/* THE FRONT DESK
   Start menu, clock and full-screen screens, shared by both pages.
   The clock is accurate, which is more than most dungeons will give you. */
const Shell = (() => {
  const $ = (id) => document.getElementById(id);
  const labels = { about: "About Me", resume: "Resume.doc", projects: "My Projects", skills: "Skills", contact: "Contact Me", mines: "Minesweeper", bin: "Recycle Bin", display: "Display" };

  // items: [icon, label, action], or null for a separator
  function startMenu(items) {
    const menu = $("start-menu"), start = $("start-button");
    start.append(icon("start"), "Start");
    $("banner-name").textContent = CONTENT.name;
    const toggle = (show) => {
      menu.hidden = !show;
      start.setAttribute("aria-expanded", show);
      if (show) menu.querySelector("button").focus();
    };
    $("start-items").append(...items.map((it) => it
      ? h("li", {}, h("button", { type: "button", onclick: () => { toggle(false); it[2](); } }, icon(it[0]), it[1]))
      : h("li", { class: "sep" })));
    start.addEventListener("click", () => toggle(menu.hidden));
    document.addEventListener("pointerdown", (e) => { if (!menu.hidden && !menu.contains(e.target) && !start.contains(e.target)) toggle(false); });
    menu.addEventListener("keydown", (e) => {
      const all = [...menu.querySelectorAll("button")], i = all.indexOf(document.activeElement);
      if (e.key === "ArrowDown") all[(i + 1) % all.length].focus();
      else if (e.key === "ArrowUp") all[(i - 1 + all.length) % all.length].focus();
      else if (e.key === "Escape") { toggle(false); start.focus(); }
      else return;
      e.preventDefault();
    });
  }

  function clock() {
    const now = new Date();
    $("clock").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    $("clock").title = now.toLocaleDateString([], { dateStyle: "full" });
    setTimeout(clock, 60000 - (now % 60000));
  }

  // Covers the page until a click, a key, or the time runs out
  function screen(cls, kids, onDone = () => {}, ms) {
    const back = document.activeElement;
    const el = h("button", { type: "button", class: "screen " + cls }, kids);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      el.remove();
      back?.focus?.({ preventScroll: true });
      onDone();
    };
    el.addEventListener("click", finish);
    el.addEventListener("keydown", (e) => { e.preventDefault(); e.stopPropagation(); finish(); });
    document.body.append(el);
    el.focus();
    if (ms) setTimeout(finish, ms);
    return el;
  }
  const boot = (then) => screen("boot", [icon("start"), h("b", {}, CONTENT.name + " ", h("i", {}, "98")), h("span", { class: "sr-only" }, "Starting up. Press to skip."), h("span", { class: "boot-bar" })], then, 1800);
  const shutDown = (then) => screen("off", [h("b", {}, "It's now safe to turn off your computer."), h("span", {}, "Click or tap to start it again.")], () => boot(then));

  document.title = CONTENT.name;
  $("print-resume").className = "doc";
  document.documentElement.classList.add("js");
  $("print-resume").replaceChildren(...resumeDoc());
  Settings.apply(Settings.load());
  matchMedia("(max-width: 640px), (pointer: coarse)").addEventListener("change", () => Settings.apply(Settings.load()));
  clock();

  return { labels, startMenu, screen, boot, shutDown };
})();
