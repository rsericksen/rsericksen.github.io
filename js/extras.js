/* FLOOR 3: THE LOOT GOBLIN'S OFFICE
   Achievements, loot boxes, a fox and a hockey game.
   The goblin is on break. Take a number. The number is 4. It's always 4. */
const Extras = (() => {
  // The dungeon's opinions of you, written in advance. It had a feeling.
  // One per secret: [title, description]. The names match the list in home.js.
  const ACHIEVEMENTS = {
    mines: ["Watch Your Step", "You saw a tiny explosive on a stranger's website and clicked it. Your survival instincts have been noted, and not in a good way."],
    trash: ["Dumpster Diver", "You went through somebody's garbage. They left four resumes in there. You read all the file names, didn't you?"],
    hotdog: ["Condiment Crimes", "You made everything red and yellow on purpose. Your eyes have filed a complaint."],
    bsod: ["No Means No", "You were told twice not to close the window. You closed the window. We respect the commitment."],
    stars: ["Staring Contest", "You poked a person in the face five times and were rewarded with outer space. This teaches a terrible lesson."],
    hockey: ["Keep Your Head Up", "You stepped onto the ice with a very large defenseman. Fortunately for you, you ARE the very large defenseman."],
    cats: ["Unauthorized Roommates", "You let two cats onto the taskbar. They live here now. You work for them. Congratulations on the new job."],
    bass: ["Felt, Not Heard", "You picked up somebody else's bass without asking and played it at full confidence. The neighbors would like a word. The word is 'again.'"],
    fox: ["What Does He Say", "You found a fox living behind the taskbar. He was there the whole time. He has seen your browsing habits, and he's choosing to be cool about it."],
    crawler: ["Going Down?", "You saw a stairwell and thought it was a good idea. That's exactly how these things start."],
    desktop: ["Nested Computing", "You found a computer inside a website inside your computer. Please don't look for another one inside that."],
  };
  // Tested for balance by nobody. The tiara has already been claimed.
  const LOOT = [
    ["Free Trial CD-ROM", "1,000 free hours of something. Also works as a coaster."],
    ["Dial-Up Scroll", "Summons a horrible screech. Nobody in the house can use the phone."],
    ["Lynx of Ambidexterity", "Flips upside down for left-handed crawlers. +5 to dexterity, in whichever hand you like."],
    ["Slap Bracelet of Binding", "Banned in most schools and all dungeons."],
    ["Mullet of Protection", "Business in the front, +4 armor in the back."],
    ["Nomad of Brief Adventure", "An entire 16-bit console in your hands. +10 to everything, until the batteries die. You have about two hours."],
    ["Liquid Crystal Letdown", "Grandma swore it was the same game. -5 to morale, +10 to saying thank you."],
    ["Left Hockey Glove", "Smells incredible, in the original sense of the word."],
    ["Cartridge of Blowing Into", "Never proven to help. Everyone does it anyway."],
    ["Spiked Collar of Confidence", "+3 to entrances. Not machine washable."],
    ["Spare Tiara", "Princess Kiwi already has one. She will be taking this one too."],
  ];

  function toast(name, openLoot) {
    const [title, text] = ACHIEVEMENTS[name];
    let timer;
    const close = () => { clearTimeout(timer); el.remove(); };
    const wait = () => { clearTimeout(timer); timer = setTimeout(close, 12000); };
    const el = h("aside", { class: "toast", role: "status", onpointerenter: () => clearTimeout(timer), onpointerleave: wait, onfocusin: () => clearTimeout(timer), onfocusout: wait },
      icon("loot"),
      h("div", {}, h("h2", {}, "New Achievement!"), h("h3", {}, title), h("p", { class: "prose" }, text),
        h("p", { class: "prose" }, "Reward: one loot box."),
        h("div", { class: "row" }, h("button", { type: "button", class: "btn", onclick: () => { close(); openLoot(); } }, "Go to loot"), h("button", { type: "button", class: "btn", onclick: close }, "Dismiss"))));
    document.body.append(el);
    wait();
  }

  // Loot boxes with no microtransactions. The dungeon's shareholders are furious.
  // You get one box per secret found, and never the same item twice
  const lootApp = (store) => ({
    title: "Loot Boxes", icon: "loot", w: 32, h: 36,
    render(body) {
      const count = h("p", { role: "status" }), prize = h("p", { class: "prose" });
      const button = h("button", { type: "button", class: "btn", "data-focus": true, onclick() {
        const have = store.get("loot", []);
        const left = LOOT.map((_, i) => i).filter((i) => !have.includes(i));
        const i = left[(Math.random() * left.length) | 0];
        store.set("loot", [...have, i]);
        draw(i);
      } }, "Open a box");
      const list = h("ul", { class: "field" });
      function draw(latest) {
        const have = store.get("loot", []).filter((i) => LOOT[i]);
        const boxes = Math.min(store.get("eggs", []).length, LOOT.length) - have.length;
        count.textContent = boxes > 0 ? `Unopened boxes: ${boxes}` : "No boxes left. Find another secret to earn one.";
        button.disabled = boxes <= 0;
        prize.textContent = latest == null ? "" : `You got: ${LOOT[latest][0]}!`;
        list.hidden = !have.length;
        list.replaceChildren(...[...have].reverse().map((i) => h("li", {}, h("b", {}, LOOT[i][0]), h("br"), LOOT[i][1])));
      }
      body.append(h("div", { class: "loot" }, icon("loot"), count, button, prize, list));
      draw();
    },
  });

  /* A stairwell with a timer on it. Dawdle and the floor goes, taking the homepage with it.
     The homepage gets better. */
  const stairsApp = (store, calm, openLoot) => ({
    title: "Stairwell", icon: "stairs", w: 32, h: 27,
    render(body, win) {
      const floor = store.get("floor", 1), next = Math.min(floor + 1, 18);
      let left = 10;
      const clock = h("div", { class: "led", role: "timer", "aria-label": "Seconds left" }, "010");
      const say = h("p", { class: "prose", role: "status" }, `Floor ${floor} is closing for renovations, by which we mean falling into a hole. The stairs are right there.`);
      const go = h("button", { type: "button", class: "btn", "data-focus": true, onclick: () => land(`You took the stairs like a professional. Welcome to floor ${next}. It looks identical. The budget ran out.`) }, "Take the stairs");
      const row = h("div", { class: "row" }, go);
      const land = (text) => {
        clearInterval(timer);
        store.set("floor", next);
        say.textContent = text;
        const loot = h("button", { type: "button", class: "btn", onclick: () => { WM.close("stairs"); openLoot(); } }, "Go to loot");
        row.replaceChildren(loot);
        loot.focus({ preventScroll: true });
      };
      const timer = setInterval(() => {
        if (!win.isConnected) return clearInterval(timer); // closed the window. The floor respects that
        clock.textContent = String(--left).padStart(3, "0");
        if (left === 3) say.textContent = "Most people are on the stairs by now. Just an observation.";
        if (left > 0) return;
        const page = document.getElementById("page");
        if (!calm()) {
          page.classList.add("collapse");
          setTimeout(() => page.classList.remove("collapse"), 2600);
        }
        land(`The floor collapsed with you on it. You landed on floor ${next}, on your dignity. The homepage broke your fall.`);
      }, 1000);
      body.append(h("div", { class: "loot legend" }, h("h2", {}, "Floor collapse in"), clock, say, row));
    },
  });

  /* FLOOR BOSS DEFEATED. The floor was a homepage. The boss was your free time.
     For finding every secret: one Legendary box, seven color schemes and a level for Ryan. */
  const clearedApp = (store, total, calm) => ({
    title: "Floor Cleared", icon: "loot", w: 38, h: 40,
    render(body, win) {
      const wear = (scheme, label) => h("button", { type: "button", class: "btn", onclick: () => { const s = { ...Settings.load(), scheme }; Settings.apply(s); Settings.save(s); } }, label);
      const prize = h("div", { class: "prize", role: "status" });
      const box = icon("loot");
      const open = h("button", { type: "button", class: "btn", "data-focus": true, onclick() {
        open.disabled = true;
        box.classList.add("shake");
        setTimeout(() => {
          store.set("legendary", true);
          open.remove(); reveal();
          prize.querySelector("button").focus({ preventScroll: true });
          prize.scrollIntoView({ block: "nearest" });
        }, calm() ? 0 : 900);
      } }, "Open the Legendary box");
      const reveal = () => {
        box.classList.remove("shake");
        prize.append(
          h("h3", {}, "You got: Bag of Old Handhelds!"),
          h("p", { class: "prose" }, "Soul-bound. Needs twenty-two batteries, and every one of them is dead. Grants seven color schemes, which now live in Display."),
          h("div", { class: "row" }, Settings.handhelds.map(([id, name]) => wear(id, name)), wear("standard", "Regular colors")),
          h("p", { class: "prose" }, "Also, Ryan absorbed the leftover experience and reached level 99. He did nothing to earn this."),
          h("div", { class: "row" }, h("button", { type: "button", class: "btn", onclick: () => { WM.close("cleared"); WM.open("about"); } }, "Go look at him")));
      };
      body.append(h("div", { class: "loot legend" }, box,
        h("h2", {}, "New Achievement!"), h("h3", {}, "Hundred Percenter"),
        h("p", { class: "prose" }, `You found all ${total} secrets on a stranger's homepage. The resume was one click away the entire time. You looked under the taskbar instead.`),
        h("p", { class: "prose" }, "We're told this is the part where we say we're proud of you. Fine. Don't make it weird."),
        open, prize));
      if (store.get("legendary", false)) { open.remove(); reveal(); }
    },
  });

  // Every achievement earned so far, to read again. The rest stay a mystery.
  const achievementsApp = (store, openCleared, startOver) => ({
    title: "Achievements", icon: "loot", w: 38, h: 42,
    render(body) {
      const found = store.get("eggs", []).filter((name) => ACHIEVEMENTS[name]), all = Object.keys(ACHIEVEMENTS).length;
      body.append(h("div", { class: "loot" },
        h("p", {}, `Earned: ${found.length} of ${all}`),
        store.get("cleared", false) && h("button", { type: "button", class: "btn", onclick: openCleared }, "Hundred Percenter: see your prize"),
        h("ul", { class: "field", tabindex: "0", "data-focus": true, "aria-label": "Achievements" },
          found.map((name) => h("li", {}, h("b", {}, ACHIEVEMENTS[name][0]), h("p", { class: "prose" }, ACHIEVEMENTS[name][1]))),
          found.length < all && h("li", {}, h("b", {}, "???"), h("p", { class: "prose" }, `${all - found.length} still out there. Start > Run > help has hints.`))),
        found.length > 0 && h("button", { type: "button", class: "btn", onclick(e) {
          if (e.target.dataset.sure) return startOver();
          e.target.dataset.sure = 1;
          e.target.textContent = "Forget everything? Click again";
        } }, "Start over")));
    },
  });

  /* NPC: Jagger. Class: Bard, probably. Alignment: Chaotic Helpful.
     Two pairs of shoes, and strong feelings about both. Drops: advice.
     He pops up from behind the taskbar, says hi and ducks back down */
  const onFirefox = /firefox|fxios/i.test(navigator.userAgent);
  const FOX_SAYS = [
    // Browsers
    onFirefox ? "you're on Firefox? excellent taste. I'm biased." : "you're not on Firefox. I'm not mad. my tail is just like this.",
    "yes, there's a browser named after me. no, I don't see a dime.",
    "best viewed in Netscape Navigator. second best viewed by a fox.",
    "I miss Netscape. you could make a sandwich while the page loaded.",
    "shh. if someone picks up the phone, we both disappear.",
    // Dungeon Crawler Carl
    "new achievement! you talked to a fox. reward: more fox.",
    "if you find a stairwell on this page, bring snacks. and pants.",
    "the cat with the tiara says I'm in her party now. I wasn't asked.",
    "I'm not a boss fight. I'm more of a safe room with a tail.",
    "I opened a loot box once. it had a smaller loot box in it. and judgment.",
    // Everything else
    "nice website. needs more fox.",
    "go Devils.",
    "somebody left a bass around here somewhere.",
    "if you get lost, I'll find you. it's kind of my job.",
  ];
  let fox, foxLine;
  function showFox() {
    fox?.remove();
    let timer;
    const say = h("span", { class: "meow", role: "status" });
    const el = fox = h("button", { type: "button", class: "peek", "aria-label": "Jagger the fox", onclick: talk }, say, h("img", { src: "images/jagger.svg", alt: "", width: 124, height: 130 }));
    function talk() {
      const lines = FOX_SAYS.filter((l) => l !== foxLine);
      say.textContent = foxLine = lines[(Math.random() * lines.length) | 0];
      el.classList.remove("down");
      clearTimeout(timer);
      timer = setTimeout(() => { say.textContent = ""; el.classList.add("down"); timer = setTimeout(() => el.remove(), 500); }, 6000);
    }
    document.body.append(el);
    talk();
  }

  /* MINI-BOSS ARENA: hockey. Twist: the mini-boss is you, and you're #4. Stop the puck carriers before they reach your net. */
  const hockeyApp = (store) => ({
    title: "Open Ice '94", icon: "hockey", w: 30, h: 45,
    render(body, win) {
      const W = 240, H = 300, GOAL_Y = 266;
      const canvas = h("canvas", { class: "rink", width: W, height: H, tabindex: "0", role: "img", "data-focus": true, "aria-label": "Hockey rink seen from above. Move with the arrow keys." });
      const ctx = canvas.getContext("2d");
      const score = h("span", { role: "status" }), best = h("span", {});
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const held = new Set();
      let me, foes, hits, against, spawn, over, flash, shake, target;

      const label = () => {
        score.textContent = `Hits: ${hits} | Goals against: ${against}/3`;
        best.textContent = `Best: ${store.get("hits", 0)}`;
      };
      function reset() {
        me = { x: W / 2, y: 190, vx: 0, vy: 0, step: 0 };
        foes = []; hits = 0; against = 0; spawn = 0.8; over = false; shake = 0; target = null;
        flash = { text: "DROP THE PUCK!", t: 1.2 };
        label();
      }

      const rect = (c, x, y, w, t) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, t); };
      function skater(s, jersey, trim, helmet, number) {
        ctx.save();
        ctx.translate(Math.round(s.x), Math.round(s.y));
        if (s.spin) ctx.rotate(s.spin);
        const k = Math.sin(s.step) > 0 ? 1 : -1;
        rect("#0002", -8, 9, 17, 3);
        rect("#111", -6, 5 + k, 4, 5); rect("#111", 2, 5 - k, 4, 5);    // legs
        rect(jersey, -8, -5, 16, 11); rect(trim, -8, 3, 16, 2);         // jersey
        rect("#222", -10, -2, 3, 5); rect("#222", 7, -2, 3, 5);         // gloves
        rect("#f0c090", -3, -8, 6, 4); rect(helmet, -4, -12, 8, 5);     // head
        rect("#b07030", 9, 0, 2, 10); rect("#b07030", 9, 9, 6, 2);      // stick
        if (number) { rect("#fff", -3, -4, 1, 4); rect("#fff", -3, -1, 5, 1); rect("#fff", 1, -4, 1, 7); }
        if (s.puck) rect("#000", 14, 11, 4, 2);
        ctx.restore();
      }
      function words(text, y, size) {
        ctx.font = `900 ${size}px "Arial Black", Impact, sans-serif`;
        ctx.textAlign = "center"; ctx.lineWidth = 4; ctx.strokeStyle = "#000"; ctx.fillStyle = "#ffe600";
        ctx.strokeText(text, W / 2, y); ctx.fillText(text, W / 2, y);
      }
      function draw() {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        rect("#101018", 0, 0, W, H);
        if (shake > 0 && !calm) ctx.translate(Math.random() * 4 - 2, Math.random() * 4 - 2);
        rect("#eef6ff", 6, 0, W - 12, H - 8);
        rect("#c8102e", 6, 100, W - 12, 3); rect("#2040c0", 6, 40, W - 12, 5); rect("#2040c0", 6, 172, W - 12, 5);
        ctx.strokeStyle = "#2040c0"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(W / 2, 101, 28, 0, 7); ctx.stroke();
        ctx.strokeStyle = "#c8102e";
        for (const x of [55, W - 55]) { ctx.beginPath(); ctx.arc(x, 226, 20, 0, 7); ctx.stroke(); rect("#c8102e", x - 2, 224, 4, 4); }
        rect("#c8102e", 6, GOAL_Y + 6, W - 12, 2);
        ctx.fillStyle = "#9cd0ff"; ctx.beginPath(); ctx.arc(W / 2, GOAL_Y + 6, 24, Math.PI, 0); ctx.fill();
        rect("#c8102e", W / 2 - 18, GOAL_Y + 8, 36, 14); rect("#fff", W / 2 - 16, GOAL_Y + 8, 32, 12);
        for (let i = -12; i <= 12; i += 6) rect("#c0c0c0", W / 2 + i, GOAL_Y + 8, 1, 12);
        rect("#e0c040", 2, 0, 4, H); rect("#e0c040", W - 6, 0, 4, H);
        for (const s of [...foes, me].sort((a, b) => a.y - b.y))
          s === me ? skater(s, "#c8102e", "#000", "#000", true) : skater(s, "#fff", "#2040c0", "#2040c0");
        if (over) { words("FINAL", 120, 34); words(`${hits} HIT${hits === 1 ? "" : "S"}`, 152, 24); }
        else if (flash.t > 0) words(flash.text, 90, 20);
      }

      function update(dt) {
        flash.t -= dt; shake -= dt;
        for (const f of foes) {
          if (f.down) { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= 0.97; f.vy *= 0.97; f.spin += 9 * dt; f.down += dt; }
          else {
            f.t += dt; f.step += dt * 12;
            // MOB: Puck Carrier. Level 7. Believes he can go through the middle. He cannot.
            // weave across the ice, then cut to the net
            const want = f.y < 180 ? f.lane + Math.sin(f.t * 2.2) * 34 : W / 2;
            f.x += Math.max(-70, Math.min(70, (want - f.x) * 3)) * dt;
            f.y += f.speed * dt;
          }
        }
        if (over) return;

        const max = 165, kx = held.has("arrowright") - held.has("arrowleft"), ky = held.has("arrowdown") - held.has("arrowup");
        let gx = 0, gy = 0;
        if (kx || ky) { const n = Math.hypot(kx, ky); gx = (kx / n) * max; gy = (ky / n) * max; target = null; }
        else if (target) { const dx = target.x - me.x, dy = target.y - me.y, n = Math.hypot(dx, dy); if (n > 2) { const v = Math.min(max, n * 9); gx = (dx / n) * v; gy = (dy / n) * v; } }
        const glide = Math.min(1, dt * 9);
        me.vx += (gx - me.vx) * glide; me.vy += (gy - me.vy) * glide;
        me.x = Math.max(17, Math.min(W - 17, me.x + me.vx * dt));
        me.y = Math.max(16, Math.min(GOAL_Y - 8, me.y + me.vy * dt));
        me.step += Math.hypot(me.vx, me.vy) * dt * 0.12;

        spawn -= dt;
        if (spawn <= 0) {
          spawn = Math.max(0.65, 1.7 - hits * 0.035);
          const lane = 45 + Math.random() * (W - 90);
          foes.push({ x: lane, y: -14, lane, t: Math.random() * 3, step: 0, speed: 62 + Math.min(80, hits * 2.2) + Math.random() * 14, spin: 0, puck: true });
        }
        for (const f of foes) {
          if (f.down) continue;
          if (Math.hypot(f.x - me.x, f.y - me.y) < 17) {
            const n = Math.hypot(f.x - me.x, f.y - me.y) || 1;
            Object.assign(f, { down: 0.01, puck: false, vx: ((f.x - me.x) / n) * 170 + me.vx * 0.5, vy: ((f.y - me.y) / n) * 170 + me.vy * 0.5 });
            hits++; shake = 0.18;
            flash = { text: ["BIG HIT!", "OPEN ICE!", "HEAD UP!", "CLEAN!"][hits % 4], t: 0.7 };
            if (hits > store.get("hits", 0)) store.set("hits", hits);
            label();
          } else if (f.y > GOAL_Y) {
            f.gone = true; against++;
            flash = { text: "THEY SCORE", t: 0.9 };
            if (against >= 3) over = true;
            label();
          }
        }
        foes = foes.filter((f) => !f.gone && !(f.down > 1.6));
      }

      const aim = (e) => {
        const r = canvas.getBoundingClientRect(), k = Math.min(r.width / W, r.height / H);
        target = { x: (e.clientX - r.left - (r.width - W * k) / 2) / k, y: (e.clientY - r.top - (r.height - H * k) / 2) / k };
      };
      canvas.addEventListener("pointermove", aim);
      canvas.addEventListener("pointerdown", aim);
      const keyOf = (e) => ({ w: "arrowup", a: "arrowleft", s: "arrowdown", d: "arrowright" })[e.key.toLowerCase()] || e.key.toLowerCase();
      canvas.addEventListener("keydown", (e) => {
        if (!keyOf(e).startsWith("arrow") || e.ctrlKey || e.metaKey) return;
        held.add(keyOf(e)); e.preventDefault(); e.stopPropagation();
      });
      canvas.addEventListener("keyup", (e) => held.delete(keyOf(e)));
      canvas.addEventListener("blur", () => held.clear());

      body.append(h("div", { class: "rink-top" }, score, best, h("button", { type: "button", class: "btn", onclick: () => { reset(); canvas.focus(); } }, "New game")),
        canvas, h("p", { class: "rink-hint" }, "Point, drag or use the arrow keys. Hit them before they reach your net."));
      reset();
      let last = performance.now(), running = true;
      win.addEventListener("winclose", () => { running = false; });
      requestAnimationFrame(function frame(now) {
        if (!running) return;
        update(Math.min(0.05, Math.max(0, (now - last) / 1000)));
        last = now;
        draw();
        requestAnimationFrame(frame);
      });
    },
  });

  /* WARNING: these are not your pets. You are their staff.
     Desktop pets that stroll along the top of the taskbar */
  let cats = [];
  function toggleCats() {
    if (cats.length) { for (const c of cats) c.el.remove(); cats = []; return; }
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    cats = CONTENT.cats.filter((name) => CATS[name]).map((name, i) => {
      const svg = catSprite(name);
      const say = h("span", { class: "meow", role: "status" });
      const el = h("button", { type: "button", class: "cat", "aria-label": name, title: name }, say, svg);
      const cat = { name, el, svg, x: innerWidth * (0.2 + 0.3 * i), dir: i % 2 ? -1 : 1, walking: !calm, t: 2 + i, hush: 0 };
      const speak = (text) => { say.textContent = text; clearTimeout(cat.hush); 
        const deep = CATS[name].afterRare && CATS[name].rare.includes(text);
        cat.hush = setTimeout(() => (deep ? speak(CATS[name].afterRare) : (say.textContent = "")), 2000 + text.length * 45);
      };
      el.addEventListener("click", () => { speak(cat.line = catLine(name, cat.line)); cat.walking = false; cat.t = 2 + cat.line.length * 0.05; });
      cat.speak = speak;
      document.body.append(el);
      speak(CATS[name].title || name);
      return cat;
    });
    let last = performance.now();
    const mine = cats;
    setTimeout(() => { if (cats === mine) showFrancine(); }, 30000); // she heard there were cats
    requestAnimationFrame(function frame(now) {
      if (cats !== mine) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)), end = document.documentElement.clientWidth;
      last = now;
      for (const c of cats) {
        c.t -= dt;
        if (c.t <= 0 && !calm) { c.walking = !c.walking; c.t = 1.5 + Math.random() * 5; if (c.walking && !c.atWall && Math.random() < 0.4) c.dir *= -1; c.atWall = false; }
        if (c.walking) c.x += c.dir * CATS[c.name].speed * dt;
        const max = end - c.el.offsetWidth;
        if (c.walking && (c.x <= 0 || c.x >= max)) {
          c.dir = c.x <= 0 ? 1 : -1;
          if (CATS[c.name].wall) { c.atWall = true; c.speak(CATS[c.name].wall); c.walking = false; c.t = 1.5; }
        }
        c.x = Math.max(0, Math.min(max, c.x));
        c.el.style.transform = `translateX(${Math.round(c.x)}px)`;
        // nudge the speech bubble so it never runs off the screen
        const bubble = c.el.firstChild, half = bubble.offsetWidth / 2 + 4, middle = c.x + c.el.offsetWidth / 2;
        bubble.style.marginLeft = `${Math.max(half, Math.min(end - half, middle)) - middle}px`;
        c.svg.style.transform = c.dir < 0 ? "scaleX(-1)" : "";
        c.svg.classList.toggle("step", c.walking && (now / CATS[c.name].pace) % 2 < 1);
      }
      requestAnimationFrame(frame);
    });
  }

  // Francine's delivery route: across the taskbar, left to right, one stop on request.
  // With reduced motion she parks in the middle for a while instead.
  function showFrancine() {
    if (document.querySelector(".truck")) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, me = CATS.Francine;
    const say = h("span", { class: "meow", role: "status" }), svg = catSprite("Francine");
    let line, parked = 0, x = calm ? innerWidth / 2 - 70 : -150, last = performance.now();
    const el = h("button", { type: "button", class: "cat truck", "aria-label": "Francine, in a delivery truck", onclick() {
      say.textContent = line = catLine("Francine", line);
      parked = 2.5 + line.length * 0.05;
    } }, say, svg);
    document.body.append(el);
    say.textContent = me.title;
    if (calm) parked = 12;
    requestAnimationFrame(function drive(now) {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)), end = document.documentElement.clientWidth;
      last = now;
      if (parked > 0) { if ((parked -= dt) <= 0) { say.textContent = ""; if (calm) return el.remove(); } }
      else x += me.speed * dt;
      if (x > end) return el.remove();
      el.style.transform = `translateX(${Math.round(x)}px)`;
      const half = say.offsetWidth / 2 + 4, middle = x + el.offsetWidth / 2;
      say.style.marginLeft = `${Math.max(half, Math.min(end - half, middle)) - middle}px`;
      svg.classList.toggle("step", parked <= 0 && (now / me.pace) % 2 < 1);
      requestAnimationFrame(drive);
    });
  }

  return { toggleCats, showFrancine, showFox, toast, lootApp, achievementsApp, clearedApp, stairsApp, hockeyApp };
})();
