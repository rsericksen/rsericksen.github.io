/* FLOOR 6: THE FURNISHED ROOMS
   What goes inside each window. Sizes (w, h) are in rem: 10px each. */

const mailto = (subject = "", body = "") => {
  const q = [subject && "subject=" + encodeURIComponent(subject), body && "body=" + encodeURIComponent(body)].filter(Boolean).join("&");
  return `mailto:${CONTENT.email}${q ? "?" + q : ""}`;
};
const outLink = (url, cls, ...kids) => h("a", { href: url, class: cls, target: "_blank", rel: "noopener" }, ...kids);

// A big beige monitor, for Display Properties. It used to have a software engineer
// in it. He has been relocated to a television. He seems happier.
function bigMonitor(screen) {
  return h("template", { html: `<svg viewBox="0 0 130 118" aria-hidden="true">
    <path fill="#8a8674" d="M42 92h46v10H42z"/><path fill="#d8d4c0" d="M28 101h74l6 12H22z"/><path fill="#8a8674" d="M22 113h86v4H22z"/>
    <rect width="130" height="95" rx="5" fill="#8a8674"/><rect width="127" height="92" rx="5" fill="#d8d4c0"/>
    <path fill="#8a8674" d="M9 9h110v73H9z"/><path fill="#f4f1e4" d="M11 11h108v71H11z"/><path d="M11 11h105v68H11z"/>
    <path fill="#30c030" d="M108 85h6v3h-6z"/><path fill="#a8a490" d="M88 85h14v3H88z"/>
    <svg x="13" y="13" width="101" height="64" viewBox="0 0 101 64" preserveAspectRatio="none">${screen}</svg></svg>` }).content.firstChild;
}

// Bends the picture like the front of an old tube TV, then adds scanlines and glare.
// Everything is in TV pixels: the screen is 180 x 130, starting at 30, 18.
// Without canvas you just get the flat picture underneath. Nobody dies.
function drawTube(canvas, tv, face) {
  const W = 180, H = 130, R = Math.min(4, Math.max(2, Math.ceil(devicePixelRatio || 1))), w = W * R, hh = H * R, BOW = 0.045;
  const layer = () => { const c = h("canvas", { width: w, height: hh }); return [c, c.getContext("2d")]; };
  const [flat, a] = layer(), [rows, b] = layer(), g = canvas.getContext("2d");
  if (!g || !tv.naturalWidth || !face?.naturalWidth) return;
  a.imageSmoothingEnabled = false;
  a.drawImage(tv, 30, 18, W, H, 0, 0, w, hh);
  const s = Math.max(100 / face.naturalWidth, 114 / face.naturalHeight), fw = 100 / s, fh = 114 / s;
  a.drawImage(face, (face.naturalWidth - fw) / 2, (face.naturalHeight - fh) / 2, fw, fh, 8 * R, 8 * R, 100 * R, 114 * R);
  const shrink = (i, n) => 1 - BOW * ((i + 0.5) / n * 2 - 1) ** 2; // 1 in the middle, less toward the edges
  for (let y = 0; y < hh; y++) { const k = w * shrink(y, hh); b.drawImage(flat, 0, y, w, 1, (w - k) / 2, y, k, 1); }
  canvas.width = w; canvas.height = hh;
  g.fillStyle = "#17131d"; g.fillRect(0, 0, w, hh);
  for (let x = 0; x < w; x++) { const k = hh * shrink(x, w); g.drawImage(rows, x, 0, 1, hh, x, (hh - k) / 2, 1, k); }
  g.fillStyle = "rgba(0, 0, 12, .2)";
  for (let y = 0; y < hh; y += 2 * R) g.fillRect(0, y, w, R);
  const shade = g.createRadialGradient(w / 2, hh / 2, hh * 0.45, w / 2, hh / 2, w * 0.62);
  shade.addColorStop(0, "rgba(0, 0, 10, 0)"); shade.addColorStop(1, "rgba(0, 0, 10, .5)");
  g.fillStyle = shade; g.fillRect(0, 0, w, hh);
  const glare = g.createRadialGradient(w * 0.24, hh * 0.08, 0, w * 0.24, hh * 0.08, w * 0.5);
  glare.addColorStop(0, "rgba(255, 255, 255, .2)"); glare.addColorStop(1, "rgba(255, 255, 255, 0)");
  g.fillStyle = glare; g.fillRect(0, 0, w, hh);
}

// What the console plays when you switch it on. Written from scratch, so nobody's lawyers need to boot up.
function startupChime(audio, out) {
  const t = audio.currentTime + 0.05;
  const note = (type, freq, at, attack, length, level) => {
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t + at);
    g.gain.linearRampToValueAtTime(level, t + at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + at + length);
    o.connect(g).connect(out);
    o.start(t + at); o.stop(t + at + length + 0.05);
  };
  for (const f of [73.42, 110, 146.83, 147.6]) note("triangle", f, 0, 0.9, 3.9, 0.09); // the big warm hum
  [587.33, 880, 739.99, 1318.51].forEach((f, i) => { // the sparkle
    note("sine", f, 1.1 + i * 0.17, 0.01, 2.2, 0.08);
    note("sine", f * 2.01, 1.1 + i * 0.17, 0.01, 0.9, 0.025);
  });
}

function resumeDoc() {
  const c = CONTENT, r = c.resume;
  const job = (j) => h("div", { class: "job" },
    h("div", { class: "job-head" }, h("span", {}, h("b", {}, j.company), j.title && [", ", h("i", {}, j.title)]), h("i", {}, j.dates)),
    j.place && h("div", {}, j.place),
    j.points?.length > 0 && h("ul", { class: "points" }, j.points.map((p) => h("li", {}, p))));
  const section = (title, items) => (items?.length ? [h("h3", {}, title), ...items] : []);
  const reach = h("p", {}, [c.location, c.location && " | "], h("a", { href: mailto() }, c.email));
  for (const l of c.links) reach.append(" | ", outLink(l.url, null, l.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")));
  return [
    h("h2", {}, c.name), h("p", {}, c.role), c.tagline && h("p", {}, h("i", {}, c.tagline)), reach,
    ...section("Summary", r.summary && [h("p", {}, r.summary)]),
    ...section("Technical Skills", c.skills.map((s) => h("p", { class: "skill-line" }, h("b", {}, s.group + ": "), s.items.join(", ")))),
    ...section("Work Experience", r.experience.map(job)),
    ...section("Certifications", r.certifications?.map(job)),
    ...section("Education", r.education.map(job)),
  ].filter(Boolean);
}

/* ---------- Display settings, remembered between visits ---------- */
const Settings = {
  defaults: { scheme: "standard", wall: "auto", font: "auto" },
  // Prizes for finding every secret. Batteries not included, then or now.
  handhelds: [["dmg", "Pea Soup", 1989], ["gamegear", "Battery Eater", 1990], ["virtualboy", "Red Headache", 1995], ["pocket", "Pocket Gray", 1996],
    ["gbc", "Atomic Purple", 1998], ["gba", "Indigo Advance", 2001], ["psp", "Piano Black", 2004]],
  load() {
    try { return { ...this.defaults, ...JSON.parse(localStorage.getItem("display")) }; } catch { return { ...this.defaults }; }
  },
  apply(s) {
    const home = document.body.classList.contains("home");
    const large = s.font === "large" || (s.font === "auto" && (home || matchMedia("(max-width: 640px), (pointer: coarse)").matches));
    Object.assign(document.documentElement.dataset, { scheme: s.scheme, wall: s.wall !== "auto" ? s.wall : s.scheme === "psp" ? "waves" : home ? "stars" : "none", font: large ? "large" : "small" });
    WM.relayout();
    const color = getComputedStyle(document.documentElement).getPropertyValue("--desk").trim();
    document.querySelector('meta[name="theme-color"]').content = color;
  },
  save(s) { try { localStorage.setItem("display", JSON.stringify(s)); } catch { /* private mode */ } },
  // True once every secret has been found. Set in home.js. No, typing it in the console doesn't count.
  cleared() { try { return localStorage.getItem("cleared") === "true"; } catch { return false; } },
};

const APPS = {
  about: {
    title: "About Me", icon: "about", w: 52, h: 50,
    render(body) {
      const c = CONTENT;
      // Controller ports one and two are both live. Player two is the final form.
      const faces = [c.portrait, c.photo].filter(Boolean).map((src, i) =>
        h("img", { class: "face", src, alt: i ? "A low-resolution photo of " + c.name : "Pixel-art portrait of " + c.name, hidden: i > 0 }));
      const swap = (n) => (e) => {
        e.stopPropagation(); // a button press isn't a poke
        if (!faces[n]?.hidden) return;
        faces.forEach((f, i) => { f.hidden = i !== n; });
        paint();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) tube.animate?.([{ filter: "brightness(4) saturate(0)" }, { filter: "none" }], { duration: 240, easing: "steps(4)" });
      };
      const save = () => (Settings.cleared() ? "images/playstation-lv99.png" : "images/playstation.png");
      const set = h("img", { class: "tv", src: save(), alt: "", width: 240, height: 268 });
      addEventListener("cleared", () => { set.src = save(); }); // ding
      const tube = h("canvas", { class: "tube", "aria-hidden": "true", width: 1, height: 1 });
      const paint = () => drawTube(tube, set, faces.find((f) => !f.hidden));
      for (const img of [set, ...faces]) img.addEventListener("load", paint);
      // Power button. Black screen, hum, sparkle, and back to where you were.
      let audio, line;
      const greetings = ["Crawler found. Pants not found.", "Now loading: the next floor down", "Save points have been removed.", "Your cat outranks you."];
      const power = (e) => {
        e.stopPropagation();
        const box = e.currentTarget.parentNode;
        if (box.querySelector(".splash")) return;
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (Audio) { audio ??= new Audio(); audio.resume(); startupChime(audio, audio.destination); }
        const fresh = greetings.filter((g) => g !== line);
        line = fresh[(Math.random() * fresh.length) | 0];
        const boot = h("div", { class: "splash", role: "status" },
          h("div", { class: "gems", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("i")), h("b", {}, "RYAN"), h("span", {}, line));
        box.append(boot);
        setTimeout(() => boot.remove(), 4200);
      };
      const tv = [
        set, faces, tube, h("button", { class: "pad power", type: "button", "aria-label": "Switch on the console", onclick: power }),
        faces.length > 1 && [1, 2].map((n) => h("button", { class: "pad p" + n, type: "button", "aria-label": "Controller " + n, onclick: swap(n - 1) })),
      ];
      const general = h("div", {},
        h("div", { class: "about-top" },
          h("div", { class: "portrait" }, tv),
          h("div", {},
            h("h3", { class: "about-name" }, c.name),
            h("p", { class: "about-role" }, [c.role, c.location].filter(Boolean).join(" | ")),
            h("dl", { class: "facts" }, c.facts.flatMap(([k, v]) => [h("dt", {}, k + ":"), h("dd", {}, v)])))),
        h("div", { class: "field prose about-text" }, c.about.map((p) => h("p", {}, p))),
        h("div", { class: "row" },
          h("button", { class: "btn", type: "button", onclick: () => WM.open("resume") }, "View resume"),
          c.projects.length > 0 && h("button", { class: "btn", type: "button", onclick: () => WM.open("projects") }, "See projects"),
          h("button", { class: "btn", type: "button", onclick: () => WM.open("contact") }, "Get in touch")));
      const interests = h("div", {}, c.interests.map((i) =>
        h("div", { class: "interest" }, i.photo ? h("img", { src: i.photo, alt: "", class: "interest-photo" }) : h("span", { "data-icon": i.icon }, icon(i.icon || "folder")), h("div", {}, h("h3", {}, i.name), h("p", { class: "prose" }, i.detail)))));

      const pages = [["General", general], c.interests.length && ["Interests", interests]].filter(Boolean);
      const tabs = pages.map(([name], i) => h("button", { type: "button", role: "tab", id: "about-tab-" + i, "aria-controls": "about-panel", onclick: () => show(i) }, name));
      const panel = h("div", { class: "panel scroll", role: "tabpanel", id: "about-panel" });
      const strip = h("div", { class: "tabs", role: "tablist" }, tabs);
      strip.addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        const i = (tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length;
        show(i); tabs[i].focus();
      });
      function show(i) {
        tabs.forEach((t, j) => { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1; });
        panel.setAttribute("aria-labelledby", tabs[i].id);
        panel.replaceChildren(pages[i][1]);
        panel.scrollTop = 0;
      }
      show(0);
      body.append(strip, panel);
    },
  },

  resume: {
    title: "Resume.doc", icon: "resume", w: 64, h: 56,
    render(body) {
      body.append(
        h("div", { class: "toolbar" },
          h("button", { class: "btn", type: "button", onclick: () => print() }, "Print or save as PDF"),
          h("button", { class: "btn", type: "button", onclick: () => WM.open("contact") }, "Get in touch")),
        h("div", { class: "field doc-field" }, h("div", { class: "doc scroll", tabindex: "0", role: "region", "aria-label": "Resume" }, resumeDoc())));
    },
  },

  projects: {
    title: "My Projects", icon: "projects", w: 60, h: 40,
    render(body) {
      const details = h("div", { class: "details", "aria-live": "polite" });
      const status = h("span", {}, `${CONTENT.projects.length} object(s)`);
      const files = CONTENT.projects.map((p, i) =>
        h("button", { type: "button", onclick: () => pick(i) }, icon("folder"), h("span", {}, p.name)));
      function pick(i) {
        const p = CONTENT.projects[i];
        files.forEach((f, j) => f.setAttribute("aria-pressed", i === j));
        details.replaceChildren(h("h3", {}, p.name), h("p", { class: "prose" }, p.detail),
          ...(p.tags ? [h("p", { class: "tags" }, p.tags)] : []),
          h("div", { class: "row" }, p.url && outLink(p.url, "btn", "Open project"), p.code && outLink(p.code, "btn", "View code")));
      }
      body.append(h("div", { class: "field explorer" }, h("div", { class: "files scroll" }, files), details), h("div", { class: "status" }, status));
      if (files.length) pick(0);
    },
  },

  skills: {
    title: "Skill Manager", icon: "skills", w: 34, h: 40,
    render(body) {
      body.append(
        h("div", { class: "field tree scroll" }, CONTENT.skills.map((s) =>
          h("details", { open: true }, h("summary", {}, icon("skills"), s.group),
            h("ul", {}, s.items.map((i) => h("li", {}, icon("chip"), i)))))),
        h("div", { class: "status" }, h("span", {}, "All devices are working properly.")));
    },
  },

  contact: {
    title: "New Message", icon: "contact", w: 46, h: 38,
    render(body) {
      const subject = h("input", { class: "field", id: "mail-subject", name: "subject", autocomplete: "off" });
      const text = h("textarea", { class: "field prose", id: "mail-body", name: "body", "aria-label": "Message" });
      body.append(h("form", { class: "mail scroll", onsubmit: (e) => { e.preventDefault(); location.href = mailto(subject.value, text.value); } },
        h("div", { class: "toolbar" }, h("button", { class: "btn", type: "submit" }, "Send with my email app")),
        h("label", {}, "To:", h("input", { class: "field", id: "mail-to", readonly: true, value: CONTENT.email })),
        h("label", {}, "Subject:", subject), text,
        CONTENT.links.length > 0 && h("div", { class: "elsewhere" }, CONTENT.links.map((l) => outLink(l.url, "btn", l.name)))));
    },
  },

  mines: {
    title: "Minesweeper", icon: "mines", w: 23, h: 34,
    render(body, win) {
      const N = 9, MINES = 10, colors = ["", "#0000ff", "#008000", "#ff0000", "#000080", "#800000", "#008080", "#000", "#606060"];
      const grid = h("div", { class: "mine-grid", role: "group", "aria-label": "Minefield, 9 by 9" });
      const left = h("div", { class: "led", role: "img" }), time = h("div", { class: "led", "aria-hidden": "true" });
      const msg = h("p", { class: "mine-msg", role: "status" });
      const flagBtn = h("button", { class: "btn", type: "button", onclick: () => setFlagging(!flagging) }, "Flag");
      let cells, over, started, seconds, timer, flagging;

      const near = (i) => {
        const x = i % N, y = (i / N) | 0, out = [];
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++)
          if ((dx || dy) && x + dx >= 0 && x + dx < N && y + dy >= 0 && y + dy < N) out.push((y + dy) * N + x + dx);
        return out;
      };
      const setFlagging = (v) => { flagging = v; flagBtn.setAttribute("aria-pressed", v); };
      const pad = (n) => String(n).padStart(3, "0");
      function draw() {
        cells.forEach((c, i) => {
          const showMine = over && c.mine && !(c.flag && over === "won");
          c.el.className = (c.open ? "open" : "") + (c.boom ? " boom" : "");
          c.el.style.color = c.open && !c.mine ? colors[c.n] : c.flag ? "#d00000" : "";
          if (showMine) c.el.replaceChildren(icon("mines"));
          else c.el.textContent = c.open ? c.n || "" : c.flag ? "\u2691" : "";
          const what = showMine ? "mine" : c.open ? (c.n ? c.n + " nearby" : "clear") : c.flag ? "flagged" : "hidden";
          c.el.setAttribute("aria-label", `Row ${((i / N) | 0) + 1}, column ${(i % N) + 1}, ${what}`);
        });
        const n = Math.max(0, MINES - cells.filter((c) => c.flag).length);
        left.textContent = pad(n);
        left.setAttribute("aria-label", n + " mines left to flag");
        time.textContent = pad(seconds);
      }
      function finish(result) {
        over = result; clearInterval(timer);
        if (result === "won") cells.forEach((c) => { if (c.mine) c.flag = true; });
        msg.textContent = result === "won" ? `You cleared it in ${seconds} seconds.` : "Boom. Press New to try again.";
      }
      function start(first) {
        started = true;
        const safe = new Set([first, ...near(first)]);
        for (let placed = 0; placed < MINES;) {
          const i = (Math.random() * N * N) | 0;
          if (!cells[i].mine && !safe.has(i)) { cells[i].mine = true; placed++; }
        }
        cells.forEach((c, i) => { c.n = near(i).filter((j) => cells[j].mine).length; });
        timer = setInterval(() => { seconds = Math.min(999, seconds + 1); time.textContent = pad(seconds); }, 1000);
      }
      function flag(i) {
        if (over || cells[i].open) return;
        cells[i].flag = !cells[i].flag;
        draw();
      }
      function dig(i) {
        if (over || cells[i].flag || cells[i].open) return;
        if (!started) start(i);
        if (cells[i].mine) { cells[i].boom = true; finish("lost"); return draw(); }
        const queue = [i];
        while (queue.length) {
          const j = queue.pop(), c = cells[j];
          if (c.open || c.flag) continue;
          c.open = true;
          if (!c.n) queue.push(...near(j));
        }
        if (cells.every((c) => c.open || c.mine)) finish("won");
        draw();
      }
      function reset() {
        clearInterval(timer);
        over = null; started = false; seconds = 0; setFlagging(false);
        msg.textContent = "Right-click to flag, or turn on Flag and tap.";
        cells = Array.from({ length: N * N }, (_, i) => ({ n: 0, el: h("button", {
          type: "button",
          onclick: () => (flagging ? flag(i) : dig(i)),
          oncontextmenu: (e) => { e.preventDefault(); flag(i); },
        }) }));
        grid.replaceChildren(...cells.map((c) => c.el));
        draw();
      }
      win.addEventListener("winclose", () => clearInterval(timer));
      body.append(h("div", { class: "mine-wrap scroll" }, h("div", { class: "mine-box" },
        h("div", { class: "mine-top" }, left, h("button", { class: "btn", type: "button", onclick: reset }, "New"), flagBtn, time), grid), msg));
      reset();
    },
  },

  bin: {
    title: "Recycle Bin", icon: "bin", w: 42, h: 28,
    render(body) {
      const list = h("div", { class: "field bin-field scroll" });
      const status = h("span", {}, `${CONTENT.recycleBin.length} object(s)`);
      const empty = h("button", { class: "btn", type: "button", onclick: () => {
        list.replaceChildren(h("p", { class: "empty" }, "The Recycle Bin is empty."));
        status.textContent = "0 object(s)";
        empty.disabled = true;
      } }, "Empty Recycle Bin");
      list.append(h("table", { class: "bin" }, h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Name"), h("th", { scope: "col" }, "Size"))),
        h("tbody", {}, CONTENT.recycleBin.map(([n, s]) => h("tr", {}, h("td", {}, n), h("td", {}, s))))));
      body.append(h("div", { class: "toolbar" }, empty), list, h("div", { class: "status" }, status));
    },
  },

  display: {
    title: "Display Properties", icon: "display", w: 34, h: 42,
    render(body) {
      const s = Settings.load();
      const pick = (key, label, options) => {
        const sel = h("select", { class: "field", id: "display-" + key, onchange: () => { s[key] = sel.value; Settings.apply(s); Settings.save(s); } },
          options.map(([v, t]) => h("option", { value: v }, t)));
        sel.value = s[key];
        return h("label", {}, label, sel);
      };
      body.append(h("div", { class: "panel scroll display" },
        h("div", { class: "preview" }, bigMonitor(
          '<path fill="var(--desk)" d="M0 0h101v64H0z"/><path fill="var(--face)" d="M16 10h66v38H16zM0 57h101v7H0z"/><path fill="var(--title-a)" d="M18 12h62v6H18z"/><path fill="var(--field)" d="M18 20h62v26H18z"/><path fill="var(--sel)" d="M22 24h30v4H22z"/><path fill="var(--field-text)" d="M22 32h48v2H22zM22 37h40v2H22z"/>')),
        pick("scheme", "Color scheme:", [["standard", "Standard"], ["plum", "Plum"], ["spruce", "Spruce"], ["jersey", "New Jersey"], ["hotdog", "Hot Dog Stand"], ["contrast", "High Contrast"],
          ...(Settings.cleared() ? Settings.handhelds.map(([id, name, year]) => [id, `${name} (${year})`]) : [])]),
        pick("wall", "Wallpaper:", [["auto", "Automatic"], ["none", "(None)"], ["stars", "Stars"], ["clouds", "Clouds"], ["tiles", "Tiles"], ["weave", "Weave"]]),
        pick("font", "Font size:", [["auto", "Automatic"], ["small", "Small Fonts"], ["large", "Large Fonts"]])));
    },
  },
};
