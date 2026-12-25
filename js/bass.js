/* FLOOR 5: THE BASSMENT
   (The dungeon would like to apologize for that. The dungeon will not.)

   ITEM: Bass of Mild Property Damage. +5 Rhythm, -5 Relationship with Downstairs.
   A playable bass, modeled on the real one. Every note is made from scratch
   with a plucked-string simulation (Karplus-Strong), so there are no sound files. */
const Bass = (() => {
  // Top to bottom, the way the neck is drawn: G D A E
  const STRINGS = [["G", 43], ["D", 38], ["A", 33], ["E", 28]]; // MIDI note of each open string
  const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  // Each keyboard row is a string and each key along it is a fret, starting with the open string
  const KEYS = [
    ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Digit0"],
    ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP"],
    ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "Semicolon"],
    ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma", "Period", "Slash"],
  ];
  const FRETS = 12;
  const freq = (midi) => 440 * 2 ** ((midi - 69) / 12);

  // Spell: Summon String. Components: noise, a circle, and an audio engineering degree
  // that has been waiting its entire life for this function.
  // A burst of noise goes round a loop one wavelength long, losing its top end on every lap
  function pluck(rate, hz, seconds = 3) {
    const out = new Float32Array((rate * seconds) | 0);
    const delay = rate / hz - 0.5, whole = Math.floor(delay), part = delay - whole;
    let soft = 0, sum = 0;
    for (let i = 0; i < whole; i++) { soft += (Math.random() * 2 - 1 - soft) * 0.35; out[i] = soft; sum += soft; }
    for (let i = 0; i < whole; i++) out[i] -= sum / whole;
    const keep = 0.001 ** (1 / (hz * 4.5)); // rings for about 4.5 seconds
    const at = (i) => (i < 0 ? 0 : out[i]);
    const tap = (i) => at(i - whole) * (1 - part) + at(i - whole - 1) * part;
    for (let i = whole; i < out.length; i++) out[i] = keep * 0.5 * (tap(i) + tap(i - 1));
    let peak = 0;
    for (const v of out) peak = Math.max(peak, Math.abs(v));
    const fade = rate * 0.3;
    for (let i = 0; i < out.length; i++) out[i] *= (0.9 / peak) * Math.min(1, i / 60, (out.length - i) / fade);
    return out;
  }

  // Neck geometry, in drawing units. The frets are spaced like real ones.
  const W = 400, H = 176, NUT = 92, BRIDGE = 370, TOP = 52, GAP = 16;
  const fretX = (n) => NUT + (BRIDGE - NUT) * (1 - 2 ** (-n / 12));
  const stringY = (s) => TOP + 8 + s * GAP;

  function drawBody(ctx) {
    const box = (c, x, y, w, t) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, t); };
    const dot = (c, x, y, r) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
    const shape = (fill, d, line) => { const p = new Path2D(d); ctx.fillStyle = fill; ctx.fill(p); if (line) { ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.stroke(p); } };
    box("#17151a", 0, 0, W, H); // the case, with a plush lining
    for (let i = 0; i < 900; i++) box(i % 2 ? "#211e25" : "#100e12", (i * 73) % W, (i * 41) % H, 2, 1);

    shape("#8fd6d8", "M246 34C240 14 262 6 280 14C298 22 306 20 322 11C352-3 384 14 391 50C396 76 396 98 392 122C386 160 356 174 326 165C304 158 292 152 270 163C246 175 214 172 210 152C207 138 222 132 234 130C243 128 246 122 246 114Z", "#3f8388");
    shape("#b9ecec", "M252 32C247 18 264 12 279 18C298 27 308 25 324 16C346 7 368 14 379 34C364 18 344 15 326 22C308 31 296 32 278 24C264 18 254 22 256 34Z");
    shape("#1c1c20", "M252 40C250 28 262 25 276 30C294 37 306 37 322 28C342 18 362 22 370 36C374 44 366 47 356 45C342 43 332 48 332 60L334 112C335 134 320 142 304 136C290 131 276 130 262 134C250 137 246 128 249 118Z", "#55555c");
    for (const [x, y] of [[258, 36], [294, 38], [366, 39], [331, 74], [327, 126], [288, 128], [255, 128]]) dot("#c8c8c8", x, y, 1.4);
    for (const x of [330, 348]) { dot("#0008", x + 1, 33, 6); dot("#c9ccd2", x, 31, 5.5); dot("#7c8088", x, 31, 3); }
    box("#08080a", 294, 82, 15, 36); box("#08080a", 310, 52, 15, 36); // split pickup
    for (const s of [0, 1, 2, 3]) for (const d of [-3, 3]) dot("#b8b8c0", s < 2 ? 317 : 301, stringY(s) + d, 1.3);
    box("#8b8f98", 364, 50, 16, 68); box("#d9dce2", 364, 50, 16, 3);
    for (const s of [0, 1, 2, 3]) { box("#e4e6ea", 366, stringY(s) - 4, 10, 8); box("#9a9ea8", 366, stringY(s) + 3, 10, 1); }

    // Headstock and its four clover-shaped tuners. Unlike real ones, these stay in tune.
    for (let i = 0; i < 4; i++) {
      const x = 17 + i * 18, y = 122 + i * 3;
      box("#a8acb4", x - 1, y - 14, 3, 12);
      for (const [dx, dy] of [[-4, 0], [4, 0], [0, 4]]) dot("#c3d2e2", x + dx, y + dy, 4.6);
    }
    shape("#dd8b22", "M92 52C84 52 82 44 74 43C58 42 48 53 32 47C14 41 4 52 5 70C6 88 16 98 32 102L70 114C82 117 82 112 92 112Z", "#8a4e10");
    for (let i = 0; i < 4; i++) { dot("#8f939b", 17 + i * 18, 82 + i * 5, 5); dot("#eceef2", 17 + i * 18, 82 + i * 5, 3); }

    const end = fretX(FRETS) + 14;
    box("#8a4e10", NUT, TOP - 5, end - NUT + 1, GAP * 4 + 10); box("#f0b040", NUT, TOP - 4, end - NUT, GAP * 4 + 8);
    for (const n of [1, 3, 5, 7, 9, 12]) { const a = fretX(n - 1), b = fretX(n), w = (b - a) * 0.5; box("#221a18", (a + b - w) / 2, TOP + 10, w, GAP * 4 - 20); }
    for (let n = 1; n <= FRETS; n++) { box("#7a5a20", fretX(n) + 1, TOP - 4, 1, GAP * 4 + 8); box("#f4f0e0", fretX(n) - 1, TOP - 4, 2, GAP * 4 + 8); }
    box("#f8f4e8", NUT - 2, TOP - 4, 4, GAP * 4 + 8);
  }

  const app = () => {
    const upright = innerWidth < 640; // on a phone the neck points up, so the strings are far enough apart to tap
    return {
      title: "Bass", icon: "record", w: upright ? 25 : 62, h: upright ? 46 : 36,
      render(body, win) {
        const canvas = h("canvas", { class: "rink bass", width: upright ? H : W, height: upright ? W : H, tabindex: "0", role: "application", "data-focus": true, "aria-label": "A four-string bass. Each row of letter or number keys plays one string, from the open string up to the ninth fret." });
        const ctx = canvas.getContext("2d");
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const art = h("canvas", { width: W, height: H });
        drawBody(art.getContext("2d"));
        const label = h("p", { class: "rink-hint", role: "status" }, "Play something!");
        const ringing = STRINGS.map(() => ({ fret: 0, at: -1e9, node: null }));
        const sounds = new Map(), fingers = new Map();
        let audio, out, running = true;

        function sound(s, fret) {
          if (!audio) {
            const Audio = window.AudioContext || window.webkitAudioContext;
            if (!Audio) return;
            audio = new Audio();
            const tone = audio.createBiquadFilter(), limit = audio.createDynamicsCompressor();
            tone.type = "lowpass"; tone.frequency.value = 2200;
            out = audio.createGain(); out.gain.value = 0.5;
            out.connect(tone).connect(limit).connect(audio.destination);
          }
          audio.resume();
          const midi = STRINGS[s][1] + fret;
          if (!sounds.has(midi)) {
            const data = pluck(audio.sampleRate, freq(midi)), buffer = audio.createBuffer(1, data.length, audio.sampleRate);
            buffer.getChannelData(0).set(data);
            sounds.set(midi, buffer);
          }
          ringing[s].node?.gain.setTargetAtTime(0, audio.currentTime, 0.012); // one note at a time per string
          const source = audio.createBufferSource(), gain = audio.createGain();
          source.buffer = sounds.get(midi);
          source.connect(gain).connect(out);
          source.start();
          ringing[s].node = gain;
        }
        function play(s, fret) {
          sound(s, fret);
          Object.assign(ringing[s], { fret, at: performance.now() });
          label.textContent = `${NOTES[(STRINGS[s][1] + fret) % 12]} (${STRINGS[s][0]} string, ${fret ? "fret " + fret : "open"})`;
        }

        // Which string and fret is under the pointer? Anywhere past the neck is the open string.
        function spot(e) {
          const r = canvas.getBoundingClientRect(), k = Math.min(r.width / canvas.width, r.height / canvas.height);
          const px = (e.clientX - r.left - (r.width - canvas.width * k) / 2) / k, py = (e.clientY - r.top - (r.height - canvas.height * k) / 2) / k;
          const x = upright ? py : px, y = upright ? H - px : py;
          const s = Math.floor((y - TOP) / GAP);
          if (s < 0 || s > 3 || x < NUT - 8 || x > BRIDGE + 10) return null;
          let fret = 0;
          if (x > NUT && x <= fretX(FRETS)) while (fretX(fret) < x) fret++;
          return { s, fret };
        }
        const touch = (e) => {
          const now = spot(e), was = fingers.get(e.pointerId);
          fingers.set(e.pointerId, now);
          if (now && (now.s !== was?.s || now.fret !== was?.fret)) play(now.s, now.fret);
        };
        canvas.addEventListener("pointerdown", (e) => { if (e.button === 0) { fingers.delete(e.pointerId); canvas.setPointerCapture(e.pointerId); touch(e); } });
        canvas.addEventListener("pointermove", (e) => { if (fingers.has(e.pointerId)) touch(e); });
        canvas.addEventListener("lostpointercapture", (e) => fingers.delete(e.pointerId));
        canvas.addEventListener("keydown", (e) => {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          const s = KEYS.findIndex((row) => row.includes(e.code));
          if (s < 0) return;
          e.preventDefault(); e.stopPropagation(); // so playing doesn't type out other secrets
          if (!e.repeat) play(s, KEYS[s].indexOf(e.code));
        });

        function draw(now) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          if (upright) ctx.setTransform(0, 1, -1, 0, H, 0);
          ctx.drawImage(art, 0, 0);
          ringing.forEach((r, s) => {
            const y = stringY(s), age = (now - r.at) / 1000, from = r.fret ? fretX(r.fret) : NUT;
            const swing = calm || age > 2.5 ? 0 : 4 * Math.exp(-age * 2) * Math.sin(age * 70);
            ctx.strokeStyle = "#0007"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(NUT, y + 2.5); ctx.lineTo(BRIDGE, y + 2.5); ctx.stroke();
            ctx.strokeStyle = "#e6e8ec"; ctx.lineWidth = 1.2 + s * 0.5;
            ctx.beginPath(); ctx.moveTo(17 + s * 18, 82 + s * 5); ctx.lineTo(NUT, y); ctx.lineTo(from, y);
            ctx.quadraticCurveTo((from + BRIDGE) / 2, y + swing * 2, BRIDGE, y); ctx.stroke();
            if (r.fret && age < 0.6) { ctx.fillStyle = "#c8102e"; ctx.beginPath(); ctx.arc((fretX(r.fret - 1) + from) / 2, y, 5, 0, 7); ctx.fill(); }
          });
        }
        body.append(canvas, label, h("p", { class: "rink-hint" }, upright ? "Tap a string, or slide along it." : "Click a string or slide along it. On a keyboard, each row is a string: 1, Q, A and Z are the open ones."));
        win.addEventListener("winclose", () => { running = false; audio?.close(); });
        requestAnimationFrame(function frame(now) {
          if (!running) return;
          draw(now);
          requestAnimationFrame(frame);
        });
      },
    };
  };
  return { app, pluck, freq };
})();
