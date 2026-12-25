/* ------------------------------------------------------------------
   FLOOR 1: THE TUTORIAL GUILD
   Everything here is true. It's the only floor where that's promised.
   EVERYTHING ABOUT YOU LIVES IN THIS FILE.
   (Note to Ryan: "you" means you. Hello again.)

   Change something, save, and reload the page. If you changed the resume,
   skills, links or contact details, also run: node tools/build_resume.js
   (Also update the title and descriptions in index.html,
   since search engines and link previews read those.)

   - Leave a string empty ("") or a list empty ([]) to hide that bit.
   - This is all public once the site is online, so think twice before
     adding a phone number or street address.
   - Put images next to index.html and refer to them by file name.
   ------------------------------------------------------------------ */
const CONTENT = {
  name: "Ryan Ericksen",
  role: "Software Engineer, Backend",
  tagline: "Specializing in financial-grade reliability, security, and cloud infrastructure",
  location: "Glen Allen, Virginia",
  email: "rsericksen@gmail.com",
  // On the TV in About Me. Player one gets the first, player two gets the second.
  // Any picture works, but 100 x 114 pixels fits the screen exactly.
  portrait: "images/me-ff7.png",
  photo: "images/me-photo.png",

  about: [
    "Hi, I'm Ryan. I'm a backend software engineer who works on real-time payments. At Capital One I was part of the team that launched FedNow, and I spend my days on services that need to be secure and stay up.",
    "I didn't take the straight road here. My degree is in audio engineering, and I spent a year and a half building and testing data center racks along the way. Now I'm an AWS Certified Solutions Architect.",
    "I'm a Jersey kid, originally from Springsteen Country and mostly raised near the Shore. Nashville borrowed me for college, then New Jersey took me back, and I worked my way around the central and northern parts of the state. North Jersey never converted me, though. It's pork roll.",
    "Home is now the Richmond, Virginia area, where I live with two cats who have yet to pay rent. If there's music on, odds are good that it's Rush, Genesis or The Wonder Years. I don't see why anyone should have to pick between prog and pop punk.",
  ],

  // Character sheet. Shown beside your portrait in About Me.
  // Constitution, Charisma and Vertical Leap withheld at the crawler's request.
  facts: [
    ["Currently", "Software Engineer at Capital One"],
    ["Previously", "SHI International, Eyeview"],
    ["Studied", "Audio Engineering Technology at Belmont University"],
    ["Now playing", "GTA VI"],
  ],

  // The "Interests" tab of About Me. icon is optional (hockey, game, cat, record,
  // handheld, loot...), or use photo: "me.jpg" to show a picture instead.
  interests: [
    { name: "Video games", icon: "game", detail: "My taste runs from whatever just came out to whatever still needs a cartridge slot. Skateboarding dragons, rude geese and upside-down castles are all welcome. I wear my favorites on my sleeve, except the sleeve is my actual arm." },
    { name: "New Jersey Devils hockey", icon: "hockey", detail: "Red and black, in the good seasons and the character-building ones. There's a 16-bit Scott Stevens on my arm, so switching teams is off the table." },
    { name: "Cats", icon: "cat", detail: "Princess Kiwi has impeccable manners and expects the same from the staff. Fig rarely has a thought, but it's always a nice one. Yes, there's a fruit theme. Mango was part of it too, and always will be." },
    { name: "Records and bass", icon: "record", detail: "I like my low end two ways: on the turntable and in my hands. The audio engineering degree has to go somewhere." },
    { name: "Handheld surgery", icon: "handheld", detail: "Old Game Boys and iPods deserve a second life. I open them up, make them better than they were, and try not to have any screws left over." },
    { name: "Dungeon Crawler Carl", icon: "loot", detail: "If this website starts handing you achievements in a sarcastic tone, blame these books." },
  ],

  // Party members. One is royalty. One is Fig.
  // The cats that wander along the taskbar. They're drawn in js/cats.js.
  cats: ["Kiwi", "Fig"],

  resume: {
    summary: "Backend Software Engineer with 5+ years of experience building secure, high-availability systems for real-time financial infrastructure. AWS Certified Solutions Architect with hands-on expertise in Java, TypeScript, Python, CI/CD automation, and cloud infrastructure. Track record of shipping resilient payment systems, hardening microservices against vulnerabilities, and automating deployment pipelines that reduce release friction.",
    experience: [
      {
        company: "Capital One", title: "Software Engineer", dates: "Jun 2022 – Present", place: "Richmond, Virginia (Remote)",
        points: [
          "Delivered backend services across Capital One’s RTP, ACH, and FedNow payment rails; as part of the team that launched FedNow at Capital One, built core service scaffolding and frameworks and developed robust test suites from the ground up",
          "Shipped backend features in Java, TypeScript, and JavaScript for the Payment Exchange platform, processing high-volume financial transactions",
          "Closed security vulnerabilities across core microservices through continuous Mend scanning and proactive remediation, reducing exposure windows",
          "Automated deployments to AWS ECS and Fargate by building and maintaining Jenkins CI/CD pipelines, cutting release effort and time-to-production",
          "Led semi-annual resiliency and failover testing using AWS Route53 and ECS, validating uptime for services supporting millions of transactions",
          "Administered AWS RDS and PostgreSQL database instances supporting payment processing services, managing configuration, access, and reliability",
        ],
      },
      {
        company: "SHI International Corp.", title: "Jr. Advanced Applications Engineer", dates: "Jul 2021 – Jun 2022", place: "Somerset, New Jersey (Remote)",
        points: [
          "Shipped new CRM features for enterprise clients using Microsoft Dynamics and JavaScript",
          "Owned test automation strategy across enterprise CRM projects, building suites, internal APIs, and single-page applications with C#, JavaScript, Angular, TypeScript, and Selenium",
          "Maintained Jenkins pipelines powering continuous testing, integration, and deployment across active projects",
          "Led migration of a full portfolio of projects from Jira to Azure DevOps, preserving history and minimizing team disruption",
        ],
      },
      {
        company: "SHI International Corp.", title: "Integration Data Center Technician", dates: "Jan 2020 – Jul 2021", place: "Piscataway, New Jersey",
        points: [
          "Built, configured, and tested 10+ physical data center racks weekly for enterprise clients under high throughput, resolving hardware issues end-to-end",
        ],
      },
      {
        company: "Eyeview", title: "Integration Engineer", dates: "Jun 2017 – Sep 2017", place: "New York, New York",
        points: [
          "Built Java-based data scrapers and Python automation scripts that streamlined the development team’s workflow, and developed targeted video ad campaigns using Java and third-party APIs",
        ],
      },
    ],
    certifications: [
      { company: "AWS Certified Solutions Architect – Associate", title: "Amazon Web Services", dates: "Mar 2023 – Mar 2029" },
      { company: "Certified Secure Software Engineer (CSSE)", title: "Capital One", dates: "Aug 2022" },
    ],
    education: [
      { company: "Belmont University", title: "", dates: "Aug 2011 – Apr 2015", place: "Nashville, Tennessee", points: ["Minor in Computer Science; B.S. in Audio Engineering Technology"] },
    ],
  },

  // Skill levels not shown, because everybody online is a level 15 at everything.
  // Shown as a Device Manager tree, and listed on the resume
  skills: [
    { group: "Languages", items: ["Java", "TypeScript", "JavaScript", "Python", "C#"] },
    { group: "Cloud & Infrastructure", items: ["AWS (ECS, Fargate, EC2, Route53)", "CI/CD Pipelines (Jenkins)", "Automated Deployment"] },
    { group: "Databases", items: ["AWS RDS Administration", "PostgreSQL", "SQL"] },
    { group: "Frameworks & Tools", items: ["Angular", "Selenium", "Microsoft Dynamics", "Azure DevOps", "Jira"] },
    { group: "Practices", items: ["Microservices Architecture", "Vulnerability Management (Mend)", "Resiliency & Failover Testing", "Agile/Scrum"] },
  ],

  // Quest log. Completed quests only. The abandoned ones know what they did.
  // Add code: "https://..." for a second "View code" button
  projects: [
    {
      name: "Blue Line", tags: "JavaScript, Node, GitHub Actions",
      detail: "Fan-made career tools for the Simulation Hockey League. Look up any player for career outlooks, similar past careers, stat projections, team pages and shareable cards.",
      url: "https://rsericksen.github.io/shl-blue-line/", code: "https://github.com/rsericksen/shl-blue-line",
    },
    {
      name: "SHL Career Signature", tags: "Python, SVG, GitHub Actions",
      detail: "An animated forum signature for a Simulation Hockey League player. It pulls career stats from the league's APIs, draws them in team colors, and can update itself every night.",
      code: "https://github.com/rsericksen/SHL-career-sig",
    },
    {
      name: "TubeWatcher", tags: "Python",
      detail: "Digs through your YouTube watch history to find your most watched videos and channels, and the first time you watched each channel.",
      code: "https://github.com/rsericksen/TubeWatcher",
    },
    {
      name: "Othello AI", tags: "Java, Minimax, Alpha-Beta Pruning",
      detail: "Play Othello against an AI, or let two AIs fight it out. Built with Phil Knock and James Baker Coe.",
      code: "https://github.com/rsericksen/othello-ai",
    },
    {
      name: "This Website", tags: "JavaScript, HTML, CSS, Questionable Decisions",
      detail: "New achievement! You went looking for a project while standing inside the project. Bold strategy. It's plain JavaScript with no frameworks and no build step, plus a playable bass, a hockey game, two cats and more secrets than a resume should have. Reward: you're already looking at it. There is no refund.",
      code: "https://github.com/rsericksen/rsericksen.github.io",
    },
  ],

  links: [
    { name: "GitHub", url: "https://github.com/rsericksen" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/rsericksen" },
  ],

  // Genuine 88x31 buttons, looted from the ruins of the old web. The file is
  // images/buttons/<name>.gif. Animated ones also need a <name>-still.png, and "still: true".
  buttons: [
    { name: "netscape", alt: "Netscape Now! 3.0" },
    { name: "explorer", alt: "Get Microsoft Internet Explorer", still: true },
    { name: "800x600", alt: "Best viewed at 800 x 600" },
    { name: "notepad", alt: "Made with Notepad, the right way" },
    { name: "geocities", alt: "GeoCities", still: true },
    { name: "winamp", alt: "Built listening to Winamp" },
    { name: "psx", alt: "PSX Power", still: true },
    { name: "icq", alt: "Download ICQ", still: true },
    { name: "windows98", alt: "Microsoft Windows 98" },
    { name: "html", alt: "Got HTML?" },
    { name: "hotdog", alt: "HotDog Now!", still: true },
    { name: "firefox", alt: "Firefox Now!" },
  ],

  // The town crier. Paid by the asterisk. Scrolls across the welcome window
  ticker: "Welcome to my homepage!  ***  Thanks for stopping by  ***  Sign the guestbook before you go  ***  There may be a few secrets hidden around here...",

  // Friends' sites or favorites. The webring at the bottom of the page stays
  // hidden until there's something in here: { name: "...", url: "https://..." },
  webring: [
  ],

  // Cursed items. Do not equip the resumes.
  recycleBin: [
    ["resume_FINAL.doc", "24 KB"],
    ["resume_FINAL_v2.doc", "24 KB"],
    ["resume_FINAL_v2_USE_THIS_ONE.doc", "25 KB"],
    ["under_construction.gif", "11 KB"],
    ["visitor_counter.cgi", "2 KB"],
  ],
};
