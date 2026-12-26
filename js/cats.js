/* FLOOR 4: THE ROYAL QUARTERS
   Remove your shoes. Lower your voice. One resident is a princess, and the
   other one is asleep in the hallway because he forgot where the room was.

   Kiwi and Fig, one character per pixel. Rows in `step` replace the legs
   while a cat is walking.
   F fur, D dark stripes, L light fur, I inner ear, Y eye, P pupil,
   N nose, C collar, B bell, W white fur, O rusty orange, T tiara, J jewel */
const CATS = {
  // BOSS: Princess Kiwi. Level: how dare you ask. Attack: Disappointed Blink.
  // Small, golden brown and mostly fluff: big ruff, white ear tufts, dark crown
  Kiwi: {
    speed: 50, pace: 130,
    title: "Princess Kiwi",
    says: ["You may pet me. Once.", "Mind the tiara.", "My Charisma is extremely high.", "One does not beg. One waits.", "You there. Carry me.", "Pardon me, that's my throne.", "*blinks graciously*"],
    rare: ["I AM YELLING, CARL.", "MONGO IS APPALLED.", "VIVA LA REVOLUCION, CARL."], // about 1 click in 8
    colors: { F: "#a17e52", D: "#35271d", L: "#dcc296", W: "#fbf0d8", O: "#a65f30", I: "#cfa284", Y: "#a9a24a", P: "#100c0a", N: "#8c4634", T: "#ffd84a", J: "#e0218a" },
    body: [
      "....................T.........",
      "................D.T.T.T..D....",
      "...............DIDTTJTT.DID...",
      "..............WIIFDDDDDDFIIW..",
      "...LF........WWIIFDDDDDDFIIWW.",
      "..LFFF........WFFDFDDDDFDFFW..",
      ".LFFFFL........FDFFDFFDFFDF...",
      ".FFDFFL.......LFDDDFFFFDDDFL..",
      "LFDDFFL..DDDDFLFYPYWOOWYPYFLL.",
      "FFDFFLFDDFFDDFLFYPYWOOWYPYFLLL",
      "FFFDFFFDDFFDDFLLFWWFNNFWWFFLLL",
      ".FFFFFOOFFDDFFFLLFFWDDWFFLLFLL",
      "..LFFOOOFFFFFFLFLLFLWWLFLLFLFL",
      "...LFOOFFLLFFFLFFLLFLLFLLFFLF.",
      "....FOFFLLFFFLLFFLLFFLLFLFFLL.",
      "....FFFLLFFFLL.LFFLLFLLFFLLF..",
      "....LFFLFFFLL..LLFFLFFLFLLFL..",
      ".....LFF.LF.....LLFLLFLLFLL...",
    ],
    stand: [
      ".....FDFF.......FDFF.FDFF.....",
      ".....LLLL.......LLLL.LLLL.....",
    ],
    step: [
      "....FDF.FDF....FDFF...FDFF....",
      "....LLL..LLL...LLLL....LLLL...",
    ],
  },
  // NEIGHBORHOOD MENACE (self-reported): Fig. Intelligence 1, Heart 99. Immune to
  // psychic damage, since there's nothing for it to hit.
  // Big grey tabby, enormous pupils, blue collar with a bell
  Fig: {
    speed: 34, pace: 190,
    says: ["hi!! hi. hi!", "where was I going", "I found a foot! it's mine!", "you're my best friend. who are you", "is it food?", "I had a thought but it left"],
    // RARE DROP: Every so often, the brain cell fires. Stand clear.
    rare: [
      "Every outage is just an assumption that finally met reality.",
      "We knock things off the table to learn which ones matter to you.",
      "Home was never the warm spot. It's whoever keeps giving theirs up for you.",
      "Nobody notices the work that keeps things from breaking. Do it anyway.",
      "You're not afraid of the vacuum. You're afraid of not knowing when it stops.",
    ],
    afterRare: "anyway. hi!!",
    wall: "*bonk*", // walks into the edge of the screen
    colors: { F: "#8b8577", D: "#3a372f", L: "#cfc6ae", I: "#d8b8a4", Y: "#e0b84e", P: "#0c0c0c", N: "#c06a4c", C: "#1f3f7a", B: "#f0f0f0" },
    body: [
      ".......................D........D...",
      "......................DID......DID..",
      ".DD...................DIID....DIID..",
      ".DFD..................DIIFDFFDFIID..",
      "..DD..................FFFDFDDFDFFF..",
      "..FFD................FFFFDFDDFDFFFF.",
      "..DDD................FFYYYYFFYYYYFF.",
      "..FFD................DFYPPYFFYPPYFD.",
      "..DDD...FFDFFDFFDFF..FFYPPYFFYPPYFF.",
      "..FFDFFFFFDFFDFFDFFFFDDFYYFNNFYYFDD.",
      "...DFFDFFDDFFDFFDFFFFFFFLLLNNLLLFF..",
      "...FFFDFFDFFDDFFDFFDFFDDLLLDDLLLDD..",
      "...FFFDFFDFFDFFDDFFDFFFFFLLLLLLFF...",
      "...FFDFFFDFFDFFDFFFDFFFCCCCCCCC.....",
      "...FFDFFFDFFDFFDFFDDFFFFFFBBFF......",
      "...FFDFFFFFFDFFDFFDFFDFFFFBBFF......",
      "...FFFFDFFFFFFFFFFFFFDFFFFFFFF......",
      "...FFFFLLLLLLLLLLLLLLFFFFFFFF.......",
    ],
    stand: [
      "...FFFFF............FFFF.FFFF.......",
      "...DDDDD............DDDD.DDDD.......",
      "....FFFF............FFFF.FFFF.......",
      "....DDDD............DDDD.DDDD.......",
      "....LLLLL...........LLLLLLLLL.......",
    ],
    step: [
      "..FFFF.FFFF........FFFF...FFFF......",
      "..DDDD..DDDD.......DDDD...DDDD......",
      "..FFF....FFF......FFFF.....FFFF.....",
      "..DDD....DDD......DDDD.....DDDD.....",
      "..LLLL...LLLL.....LLLLL....LLLLL....",
    ],
  },
  // SPECIAL GUEST: Queen Francine, calico, of the hardware store in Richmond, Virginia.
  // In 2025 she boarded a delivery truck, inspected North Carolina, and was driven home by staff.
  // She isn't lost. She's on patrol. Type her name and she'll swing by.
  Francine: {
    speed: 95, pace: 160,
    title: "Queen Francine of Richmond",
    says: ["I have a truck now.", "I wasn't lost. I was inspecting North Carolina.", "Aisle 9. Ask for me.", "The staff came to get me. As they should.", "Eighty-five miles. No regrets.", "Two weeks of vacation. I'd earned it."],
    colors: { K: "#14141c", S: "#2f63a8", H: "#8fb4e4", Z: "#1f4478", V: "#241c28", Q: "#ffffff", E: "#bfe4f4", X: "#8a8c94", B: "#ffe680", L: "#e03030",
      W: "#fbf6ea", O: "#e08a34", D: "#2c2628", I: "#e8a8a0", Y: "#b8c850", P: "#0c0c0c", N: "#e08a8a", R: "#d03038", U: "#3060d0", G: "#ff9a2e" },
    body: [
      "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..............",
      "KHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHK..............",
      "KSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK..............",
      "KSKKKKKKKKKKKKKKKKKSSSSSSSSSSSSSK..............",
      "KSKVOVVVVVVVVVVVVVKSSSSSSSSSSSSSK..............",
      "KSKVOOVVVVVVVVVDDVKSSSSSSSSSSSSSK..............",
      "KSKVOIOVVVVVVVDIDVKSSSSSSSSSSSSSKKKKKKKKKKK....",
      "KSKVOOOOOWWWDDDDDVKSQQSSQSQSSQSSKHHHHHHHHHK....",
      "KSKVOOOOOWWWDDDDDVKSQSQSQSQSQSQSKSSKKKKKKKK....",
      "KSKVOOYPOWWWDYPDDVKSQQSSQSQSQQQSKSSKHHEEEEK....",
      "KSKVOOYPWWWWWYPDDVKSQSQSQSQSQSQSKSSKEEEEEEK....",
      "KSKVWWWWWWNWWWWWWVKSQSQSSQSSQSQSKSSKEEEEEEKKKKK",
      "KSKVVWWWWWDWWWWWVVKSSSSSSSSSSSSSKSSKEEEEEEKSSSK",
      "KSKVVVWWWWWWWWWVVVKSSSSSSSSSSSSSKSSKKKKKKKKSSBK",
      "KSKVVVRRUURRUURRVVKSSSSSSSSSSSSSKSSSSSSSSSSSSBK",
      "LSKVVOOWWWGWWWDDVVKSSSSSSSSSSSSSKSSSSSSSSSSSSSK",
      "LSKKKKKKKKKKKKKKKKKSSSSSSSSSSSSSKSSSSSSSSSSSSSK",
      "KZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZKZZZZZZZZZZZZZK",
      "KZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZKZZZZZZZZZZZZZK",
      "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
      "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    ],
    stand: [
      "......KKKKKK.......................KKKKKK......",
      ".....KKXXXXKK.....................KKXXXXKK.....",
      ".....KKHXXHKK.....................KKHXXHKK.....",
      "......KKKKKK.......................KKKKKK......",
    ],
    step: [
      "......KKKKKK.......................KKKKKK......",
      ".....KKXXXXKK.....................KKXXXXKK.....",
      ".....KKXHHXKK.....................KKXHHXKK.....",
      "......KKKKKK.......................KKKKKK......",
    ],
  },
};

// Roll a d8. On a 1, someone gets wise or someone starts yelling.
// A random line, never the same one twice in a row
function catLine(name, last) {
  const { says, rare = [] } = CATS[name];
  const lines = (rare.length && Math.random() < 1 / 8 ? rare : says).filter((line) => line !== last);
  return lines[(Math.random() * lines.length) | 0];
}

function catSprite(name, size = 3) {
  const cat = CATS[name], width = cat.body[0].length, height = cat.body.length + cat.stand.length;
  const paint = (rows, top) => rows.map((row, y) =>
    [...row.matchAll(/([A-Z])\1*/g)].map((m) => `<rect fill="${cat.colors[m[1]]}" x="${m.index}" y="${top + y}" width="${m[0].length}" height="1"/>`).join("")).join("");
  return h("template", { html: `<svg viewBox="0 0 ${width} ${height}" width="${width * size}" height="${height * size}" shape-rendering="crispEdges" aria-hidden="true">
    ${paint(cat.body, 0)}<g class="a">${paint(cat.stand, cat.body.length)}</g><g class="b">${paint(cat.step, cat.body.length)}</g></svg>` }).content.firstChild;
}
