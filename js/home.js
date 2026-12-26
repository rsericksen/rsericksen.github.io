/* FLOOR 2: THE HOMEPAGE
   Builds the page, then hides things in it.

   NEW ACHIEVEMENT!  Read the Trap Diagram
   The dungeon went to real trouble to hide these secrets, and you walked in
   through the maintenance door with a flashlight. It isn't angry. It's just
   going to remember this. Reward: all of the answers and none of the joy. */
{
  const $ = (id) => document.getElementById(id);
  const c = CONTENT;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const loot = Extras.lootApp(store);

  /* ================= Easter eggs (trap control room, please don't lean on anything) =================
     Type the word anywhere on the page, or in Start > Run. Each one
     also has something to click (see "Hiding places" further down). */
  const eggs = {
    mines: () => WM.open("mines"),
    trash: () => WM.open("bin"),
    hotdog() {
      const s = Settings.load();
      s.scheme = s.scheme === "hotdog" ? "standard" : "hotdog";
      Settings.apply(s); Settings.save(s);
    },
    bsod: () => Shell.screen("bsod", [h("b", {}, "HOMEPAGE"),
      h("span", {}, "A fatal exception 0E has occurred at 1998:C0FFEE. The current visitor clicked something they were told not to click."),
      h("span", {}, "* Press any key to pretend this never happened."), h("span", {}, "* Nothing was harmed. Your unsaved work was never here."),
      h("span", {}, "Press any key to continue _")]),
    stars: starfield,
    hockey: () => WM.popup("hockey", Extras.hockeyApp(store)),
    cats: Extras.toggleCats,
    fox: Extras.showFox,
    bass: () => WM.popup("bass", Bass.app()),
    crawler: () => WM.popup("stairs", Extras.stairsApp(store, calm, () => WM.popup("loot", loot))),
    desktop: () => Shell.boot(() => { try { sessionStorage.setItem("booted", "1"); } catch { /* fine */ } location.href = "desktop.html"; }),
  };
  const aliases = { kiwi: "cats", fig: "cats", jagger: "fox" };
  // Royalty doesn't do achievements. She isn't on the list, and she'd like you to know that's on purpose.
  const guests = { francine: Extras.showFrancine };
  const total = Object.keys(eggs).length;
  const showAchievements = () => WM.popup("achievements", Extras.achievementsApp(store, () => showCleared(), startOver));
  const tally = h("button", { type: "button", class: "tally", title: "Read your achievements", onclick: showAchievements });
  const showTally = () => {
    const n = store.get("eggs", []).length;
    tally.textContent = n === total ? `Secrets found: all ${total}. You win the internet.` : `Secrets found: ${n} of ${total}`;
  };
  // All of them? Really? Queues the big announcement, once, ever.
  function checkCleared() {
    if (store.get("cleared", false) || store.get("eggs", []).length < total) return;
    store.set("cleared", true);
    store.set("announce", [...store.get("announce", []), "cleared"]);
    dispatchEvent(new Event("cleared"));
  }
  // New game, minus the plus. Forgets every secret, prize and level. High scores stay.
  function startOver() {
    for (const k of ["eggs", "announce", "loot", "cleared", "legendary", "floor"]) store.set(k, null);
    const s = Settings.load();
    if (Settings.handhelds.some(([id]) => id === s.scheme)) { s.scheme = "standard"; Settings.apply(s); Settings.save(s); }
    for (const id of ["achievements", "loot", "cleared", "display"]) WM.close(id);
    document.querySelector(".toast")?.remove();
    dispatchEvent(new Event("cleared")); // the TV checks its save file
    showTally();
  }
  const showCleared = () => WM.popup("cleared", Extras.clearedApp(store, total, calm));
  function egg(name) {
    const found = new Set(store.get("eggs", []));
    if (!found.has(name)) store.set("announce", [...store.get("announce", []), name]);
    store.set("eggs", [...found.add(name)].filter((n) => Object.hasOwn(eggs, n)));
    checkCleared();
    showTally();
    eggs[name]();
    announce();
  }
  // Even a dungeon has manners: nobody gets congratulated mid-bodycheck.
  // Achievements wait until nothing is covering the page and no game is on. The desktop secret
  // leaves the page, so its achievement shows up when the visitor returns.
  let waiting;
  function announce() {
    clearTimeout(waiting);
    const queue = store.get("announce", []);
    if (!queue.length) return;
    if (document.querySelector(".screen, .toast, #pop-hockey, #pop-bass, #pop-stairs")) { waiting = setTimeout(announce, 400); return; }
    store.set("announce", queue.slice(1));
    if (queue[0] === "cleared") showCleared();
    else Extras.toast(queue[0], () => WM.popup("loot", loot));
    waiting = setTimeout(announce, 400);
  }
  addEventListener("pageshow", () => { checkCleared(); announce(); });
  // For crawlers who see a thing that did nothing and click it four more times. Our people.
  // Runs fn on every nth click
  const onNth = (el, n, fn) => { let k = 0; el.addEventListener("click", () => { if (++k % n === 0) fn(); }); };

  // The void. It stares back, but only at about 60 frames per second.
  function starfield() {
    const canvas = h("canvas", {});
    const el = Shell.screen("stars", [canvas, h("span", { class: "sr-only" }, "Screensaver. Press to close.")]);
    const ctx = canvas.getContext("2d");
    const stars = Array.from({ length: 260 }, () => ({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() }));
    let last = performance.now();
    (function frame(now) {
      if (!el.isConnected) return;
      const w = canvas.clientWidth, t = canvas.clientHeight, dt = Math.min(50, Math.max(0, now - last));
      last = now;
      if (canvas.width !== w || canvas.height !== t) { canvas.width = w; canvas.height = t; }
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, t);
      ctx.fillStyle = "#fff";
      for (const s of stars) {
        s.z -= dt * 0.0003;
        if (s.z < 0.02) { s.z = 1; s.x = Math.random() - 0.5; s.y = Math.random() - 0.5; }
        const size = Math.max(1, (1 - s.z) * 4);
        ctx.fillRect(w / 2 + (s.x / s.z) * w, t / 2 + (s.y / s.z) * t, size, size);
      }
      if (!calm()) requestAnimationFrame(frame);
    })(last);
  }

  function say(title, message, info) {
    WM.popup("error", { title, icon: "about", w: 32, h: 16, render(body) {
      body.append(h("div", { class: "say" }, h("div", {}, h("span", { class: info ? "stop info" : "stop", "aria-hidden": "true" }, info ? "i" : "\u00d7"), h("p", {}, message)),
        h("div", { class: "row" }, h("button", { type: "button", class: "btn", "data-focus": true, onclick: () => WM.close("error") }, "OK"))));
    } });
  }
  function run() {
    WM.popup("run", { title: "Run", icon: "start", w: 34, h: 17, render(body) {
      const input = h("input", { class: "field", id: "run-command", autocomplete: "off", autocapitalize: "none", spellcheck: "false", "data-focus": true });
      body.append(h("form", { class: "run", onsubmit(e) {
        e.preventDefault();
        const name = input.value.trim().toLowerCase().replace(/\.exe$/, "");
        if (!name) return;
        WM.close("run");
        if (Object.hasOwn(guests, name)) guests[name]();
        else if (Object.hasOwn(aliases, name)) egg(aliases[name]);
        else if (Object.hasOwn(eggs, name)) egg(name);
        else if (name === "help") say("Help", "Try the name of a small explosive, some garbage, a snack in a bun, the night sky, a very blue screen, the sport with a puck, somebody stuck in a dungeon, a furry roommate by name, a guitar with two strings missing, a clever orange animal, or the thing your icons sit on.", true);
        else say(input.value, `Cannot find "${input.value}". Type help if you're stuck.`);
      } }, h("p", {}, "Type the name of a program and it will open for you."),
        h("label", {}, "Open:", input),
        h("div", { class: "row" }, h("button", { type: "submit", class: "btn" }, "OK"), h("button", { type: "button", class: "btn", onclick: () => WM.close("run") }, "Cancel"))));
    } });
  }

  /* ================= The page ================= */
  function pane(id, title, iconName, kids, controls) {
    return h("section", { class: "window active", id, "aria-labelledby": id + "-title" },
      h("header", { class: "titlebar" }, icon(iconName), h("h2", { id: id + "-title" }, title), controls), h("div", { class: "win-body" }, kids));
  }

  const ticker = c.ticker && h("button", { type: "button", class: "ticker", "aria-pressed": "false", title: "Click to pause", onclick: () => ticker.setAttribute("aria-pressed", ticker.getAttribute("aria-pressed") !== "true") }, h("span", {}, c.ticker));
  $("sections").append(pane("home", "Welcome", "link", [
    h("div", { class: "hero" },
      h("p", { class: "hero-hi" }, "Welcome to the homepage of"), h("h1", { class: "wordart" }, c.name),
      h("p", { class: "hero-role" }, c.role), h("p", { class: "fine" }, c.tagline), h("hr", { class: "rainbow" }),
      h("div", { class: "ring" }, h("a", { class: "btn", href: "#resume" }, "Read my resume"), c.projects.length > 0 && h("a", { class: "btn", href: "#projects" }, "See my projects"), h("a", { class: "btn", href: "#contact" }, "Sign the guestbook"))),
    ticker].filter(Boolean)));

  // MOB: The Close Button. Level 3. Looks harmless. Weakness: none. Yours: curiosity.
  let slips = 0;
  const excuses = ["You can't close this window. It's load-bearing.", "Please stop. This is your last warning."];
  const titles = { about: "About Me", resume: "Resume.doc", projects: "My Projects", skills: "Skill Manager", contact: "Sign My Guestbook" };
  const ids = Object.keys(titles).filter((id) => id === "about" || !Array.isArray(c[id]) || c[id].length);
  for (const id of ids) {
    const roll = h("button", { type: "button", "aria-label": "Roll up " + titles[id], "aria-expanded": "true", html: GLYPHS.min, onclick() {
      const up = section.classList.toggle("rolled");
      roll.innerHTML = GLYPHS[up ? "max" : "min"];
      roll.setAttribute("aria-expanded", !up);
    } });
    const x = h("button", { type: "button", "aria-label": "Close " + titles[id], html: GLYPHS.close, onclick() {
      if (slips < excuses.length) say("Error", excuses[slips++]);
      else { slips = 0; WM.close("error"); egg("bsod"); }
    } });
    const section = pane(id, titles[id], APPS[id].icon, [], h("div", { class: "controls" }, roll, x));
    APPS[id].render(section.querySelector(".win-body"), section);
    $("sections").append(section);
  }

  /* One window shows at a time. The address says which (#resume), so links, bookmarks
     and the Back button all work. No address, or one we don't know, means Home. */
  const pages = ["home", ...ids];
  const names = { home: "Home", ...Shell.labels, contact: "Guestbook" }, icons = (id) => (id === "home" ? "link" : APPS[id].icon);
  function show(e) {
    const id = pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
    const next = $(id);
    for (const p of pages) $(p).hidden = p !== id;
    for (const a of document.querySelectorAll("#side nav a")) a.hash === "#" + id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    if (next.classList.contains("rolled")) next.querySelector(".controls button").click();
    // whatever was focused may have just been hidden, so carry on from the new window
    if (e && !document.activeElement?.closest("#side, #taskbar, .popup, #" + id)) next.focus({ preventScroll: true });
    const top = next.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * 0.6) next.scrollIntoView();
  }
  for (const p of pages) $(p).tabIndex = -1;

  const visits = store.get("visits", 0) + 1;
  store.set("visits", visits);
  const counter = () => h("div", { class: "counter" }, "Times you've visited:", h("div", { class: "digits", role: "img", "aria-label": String(visits) }, [...String(visits).padStart(5, "0")].map((d) => h("b", {}, d))));
  $("side").append(pane("nav", "Explore", "folder", h("div", { class: "side-body" },
    h("nav", { "aria-label": "Sections" }, h("ul", {}, pages.map((id) => h("li", {}, h("a", { href: "#" + id }, icon(icons(id)), names[id], id === "projects" && h("span", { class: "new" }, "NEW!")))))),
    counter())));

  const badge = (cls, text, fn) => h(fn ? "button" : "div", { class: "badge " + cls, type: fn && "button", onclick: fn }, h("span", {}, text));
  const ring = c.webring, hop = (i) => ring[(i + ring.length) % ring.length];
  const speck = h("button", { type: "button", class: "speck", "aria-label": "A very small mine", onclick: () => egg("mines") }, icon("mines"));
  const rainbow = h("hr", { class: "rainbow", style: "width:100%;margin:0" });
  $("foot").append(pane("bottom", "The bottom of the page", "file", h("div", { class: "foot-body" },
    ring.length > 0 && h("div", { class: "ring" }, outLink(hop(-1).url, "btn", "<< Previous"), h("span", {}, "My webring"),
      h("button", { type: "button", class: "btn", onclick: () => window.open(hop((Math.random() * ring.length) | 0).url, "_blank", "noopener") }, "Random"), outLink(hop(0).url, "btn", "Next >>")),
    h("div", { class: "badges" }, badge("c", "Under construction", () => egg("hotdog")), badge("d", "Y2K ready!", () => egg("trash")), badge("e", "Let's go Devils!", () => egg("hockey")), badge("f", "Mind the stairwell", () => egg("crawler")), badge("g", "Best viewed with a fox", () => egg("fox"))),
    c.buttons?.length > 0 && h("div", { class: "buttons" }, c.buttons.map((b) => h("picture", {},
      b.still && h("source", { media: "(prefers-reduced-motion: reduce)", srcset: `images/buttons/${b.name}-still.png` }),
      h("img", { src: `images/buttons/${b.name}.gif`, alt: b.alt, width: 88, height: 31, loading: "lazy" })))),
    rainbow, h("p", { class: "fine" }, `\u00a9 ${new Date().getFullYear()} ${c.name}`, speck, h("br"), tally), counter()))); // the counter moves down here on small screens
  showTally();

  Shell.startMenu([
    ...pages.map((id) => [icons(id), names[id], () => WM.open(id)]), null,
    ["display", "Display", () => WM.open("display")], ["loot", "Achievements", showAchievements], ["file", "Run...", run], null,
    ["shutdown", "Shut Down...", () => Shell.shutDown(() => scrollTo(0, 0))],
  ]);
  $("clock").addEventListener("click", () => WM.open("display"));

  /* ================= Hiding places =================
     If you're reading this part first, you're either a cheater or a recruiter.
     One of those is welcome to email me. */
  onNth(document.querySelector("#about .portrait"), 5, () => egg("stars"));     // poke the portrait 5 times
  onNth(document.querySelector("#home .titlebar .icon"), 5, () => egg("desktop")); // globe on the Welcome window, 5 times
  $("about").addEventListener("click", (e) => { if (e.target.closest('[data-icon="cat"]')) egg("cats"); }); // cat icon in Interests
  $("about").addEventListener("click", (e) => { if (e.target.closest('[data-icon="record"]')) egg("bass"); }); // record icon in Interests
  const konami = "arrowup arrowup arrowdown arrowdown arrowleft arrowright arrowleft arrowright b a";
  let keys = [];
  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest?.("input, textarea, select")) return;
    keys = [...keys, e.key.toLowerCase()].slice(-10);
    const name = keys.join(" ") === konami ? "desktop" : [...Object.keys(eggs), ...Object.keys(aliases), ...Object.keys(guests)].find((n) => keys.join("").endsWith(n));
    if (name) { keys = []; if (guests[name]) guests[name](); else egg(aliases[name] || name); }
  });
  console.log("%cPsst. Start > Run > help", "font: 16px monospace; color: #0a0");

  addEventListener("hashchange", show);
  show();
}
