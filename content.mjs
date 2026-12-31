// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file, then run
//  `node build.mjs` (Vercel runs it for you on every push).
//  Each project / research / experience entry becomes its own
//  page at /projects/<slug>, /research/<slug>, /experience/<slug>.
// ─────────────────────────────────────────────────────────────

const GH = "https://github.com/Peppo250";
const RAW = "https://raw.githubusercontent.com/Peppo250";

export const site = {
  name: "Porchezhian",
  fullName: "Porchezhian Ramkumar",
  seoName: "Porchezhian R",
  altNames: ["Porchezhian R", "R. Porchezhian", "Porchezhian", "Peppo"],
  headline: "Software Engineer, AI & Full-Stack Developer",
  description:
    "Porchezhian R is a software engineer, AI engineer and full-stack developer in Chennai: LLM and RAG apps, React and FastAPI products, IEEE and Nature research.",
  // Paste the content value from Google Search Console's "HTML tag" method here.
  googleVerification: "",
  knowsAbout: ["Software engineering", "Artificial intelligence", "AI engineering", "Full-stack development", "Web development", "Python", "React", "FastAPI", "Node.js", "Retrieval-augmented generation", "Large language models", "Steganography", "NoSQL databases", "Query optimisation", "Embedded systems", "Real-time operating systems", "Machine learning", "GTM engineering"],
  domain: "https://porchezhian.in",
  role: "Final-year CSE · VIT Chennai",
  tagline:
    "Software engineer in Chennai. I build AI and LLM systems, full-stack web apps with React, Node.js and FastAPI, and low-level software in C, and publish research in IEEE and Scientific Reports.",
  // Words that cycle in the hero ("Porchezhian is a …").
  roles: ["software engineer", "full-stack developer", "published researcher", "patent co-inventor", "systems builder"],
  location: "Chennai, India",
  email: "mepeppo250@gmail.com",
  links: {
    github: GH,
    linkedin: "https://www.linkedin.com/in/porchezhian/",
    researchgate: "https://www.researchgate.net/profile/Porchezhian-Ramkumar",
    x: "https://x.com/me_peppo",
  },
  // GitHub activity strip on the home page: one dot per repo, by month started/updated.
  // Public repos only. Update when you ship something new.
  activity: [
    ["2025-12", "VITC-FFCS-Sniper"], ["2025-12", "Python-Projects"],
    ["2026-01", "Blockchain-Mempool-Monitor"],
    ["2026-03", "Fog-and-Edge"],
    ["2026-04", "IEEE-Access-Template"],
    ["2026-05", "leads-api-build"],
    ["2026-06", "Video-to-3D-AI"], ["2026-06", "Multi-Level-Web-Filter"], ["2026-06", "RTOS-Emulation"],
    ["2026-06", "Food-Detective"], ["2026-06", "Personal-AI-Tutor"], ["2026-06", "aros"],
    ["2026-07", "Stream-Nest"], ["2026-07", "Smart-License-Plate"], ["2026-07", "Tudari"],
    ["2026-07", "Enterprise-AI-Execution-Layer"], ["2026-07", "nutrimess"],
    ["2026-08", "LPG-Optimized"], ["2026-08", "Aegis"], ["2026-08", "infinite-pot"],
    ["2026-08", "last-mile-delivery-tracker"], ["2026-08", "Global-Terrorism-Defence-Dashboard"],
    ["2026-09", "PondGuard"],
  ],
};

// ── LATEST (home-page carousel) ──────────────────────────────
// Newest first. `ref` points at an entry: "projects/<slug>",
// "research/<slug>" or "experience/<slug>". `kind` and `date` are
// the labels shown on the slide; `note` overrides the entry's tagline.
export const updates = [
  { kind: "Project", date: "Dec 2026", ref: "projects/hrms", headline: "HRMS: an HR system to try", label: "HRMS", note: "Attendance, leave, payroll and hiring in one system, with sample sign-ins and apps for Windows and Android." },
  { kind: "Game", date: "Dec 2026", ref: "projects/trost-district-arc", headline: "AOT: Trost District Arc", label: "Fan game", note: "A free Attack on Titan fan game for Windows: cable swinging, giants, and a town of 7,701 houses." },
  { kind: "Internship", date: "Dec 2026", ref: "experience/adsmash", headline: "AdSmash internship, wrapped", label: "AdSmash", note: "Wrapped up GTM engineering at AdSmash: research, SEO strategy and the AI content pipeline." },
  { kind: "Game", date: "Oct 2026", ref: "projects/infinite-pot", headline: "Infinite Pot v1.0 for Windows", label: "Game", note: "A 2.5D voxel life-and-business sim: download the Windows build and explore 15 lit dioramas." },
  { kind: "Publication", date: "Sep 2026", ref: "research/hbre-normal-map-steganography", headline: "HBRE paper in Scientific Reports", label: "Sci. Reports", note: "Published in Scientific Reports (Nature Portfolio): hiding audio in procedural normal maps." },
  { kind: "Patent", date: "Sep 2026", ref: "research/vehicle-occupancy-patent", headline: "Vehicle occupancy patent published", label: "Patent", note: "Patent application published by the Indian Patent Office: detecting and authenticating vehicles in parking premises." },
  { kind: "Internship", date: "Aug 2026", ref: "experience/bserc", headline: "Def-Space internship at BSERC", label: "BSERC", note: "Completed the 120-hour Def-Space Summer Internship at BSERC and shipped an AI threat-intelligence dashboard." },
  { kind: "Internship", date: "Jul 2026", ref: "experience/rashmi-tours", headline: "Web internship at Rashmi Tours", label: "Rashmi Tours", note: "Web development internship: took a local travel business online, with SEO and Search Console." },
  { kind: "Competition", date: "Apr 2026", ref: "experience/nasa-herc", headline: "6th in the world at NASA HERC", label: "6th", note: "Team MOVIS placed 6th globally at NASA HERC 2026 in Huntsville, with the fastest first excursion." },
  { kind: "Project", date: "2026", ref: "projects/aros", headline: "AROS: an agentic research platform" },
  { kind: "Project", date: "2026", ref: "projects/lpg-catering-intelligence", headline: "LPG Catering Intelligence", label: "R² 0.997" },
  { kind: "Project", date: "2026", ref: "projects/tudari", headline: "Tudari: a local-first study app" },
  { kind: "Project", date: "2026", ref: "projects/rtos-emulator", headline: "An RTOS emulator in C" },
  { kind: "Publication", date: "Feb 2026", ref: "research/normal-maps-steganographic-carriers", headline: "First paper, at IEEE I5CPS", label: "IEEE I5CPS", note: "First paper, presented at I5CPS 2026 at NIT Puducherry and published on IEEE Xplore." },
  { kind: "Publication", date: "Jan 2026", ref: "research/acmo-nosql-cost-modeling", headline: "ACMO in IEEE Access", label: "IEEE Access", note: "Published in IEEE Access (open access): query cost modelling for schema-heterogeneous NoSQL databases." },
];

// ── CERTIFICATES ─────────────────────────────────────────────
// Images live in public/certificates/<slug>.jpg (+ -thumb.jpg, + .pdf when
// there is an original PDF). `group` sorts them on the Experience page;
// an entry's `certs: [slug]` shows the certificate on that entry's page.
export const certifications = [
  { slug: "google-cloud-associate-data-practitioner", title: "Google Cloud Certified: Associate Data Practitioner", issuer: "Google Cloud", date: "31 Aug 2026", group: "Professional", pdf: true },
  { slug: "lt-edutech-ai-edge-computing", title: "Certificate in AI & Edge Computing for Industry Applications (First Class)", issuer: "L&T EduTech · CollegeConnect", date: "25 May – 12 Jul 2026", group: "Professional", pdf: true },
  { slug: "nasa-herc-2026-participation", title: "Human Exploration Rover Challenge 2026: Participation", issuer: "NASA · Marshall Space Flight Center", date: "10–11 Apr 2026", group: "Achievements", pdf: true },
  { slug: "i5cps-2026-paper-presentation", title: "Paper presentation: Viability of Procedurally Generated Normal Maps as Steganographic Carriers", issuer: "I5CPS-2026 · NIT Puducherry · IEEE Madras Section", date: "26–27 Feb 2026", group: "Achievements", pdf: true },
  { slug: "bserc-def-space-internship", title: "Def-Space Summer Internship 2026 (120 hours)", issuer: "Bharat Space Education Research Centre", date: "4 Aug 2026", group: "Internships" },
  { slug: "rashmi-tours-internship", title: "Internship completion: web development", issuer: "Rashmi Tours & Travels", date: "1 Aug 2026", group: "Internships", pdf: true },
  { slug: "udemy-full-stack-web-development-bootcamp", title: "The Complete Full-Stack Web Development Bootcamp (61.5 h)", issuer: "Udemy · Dr. Angela Yu", date: "6 Sep 2025", group: "Courses", pdf: true, verify: "https://ude.my/UC-d6cc064d-9bad-46e2-9513-7557b04bc4ac" },
  { slug: "udemy-blender-animation-rigging", title: "Blender Animation & Rigging (8 h)", issuer: "Udemy · GameDev.tv", date: "30 Jun 2024", group: "Courses", pdf: true, verify: "https://ude.my/UC-11ff3fc2-c049-4c3c-9208-4ad10beab639" },
  { slug: "udemy-blender-material-nodes", title: "Blender Material Nodes Master: Procedural 3D Textures (16.5 h)", issuer: "Udemy · GameDev.tv", date: "7 Jun 2024", group: "Courses", pdf: true, verify: "https://ude.my/UC-d3cc76db-e043-45d6-b9a8-e13d99e1703a" },
  { slug: "udemy-complete-blender-creator", title: "Complete Blender Creator: 3D Modelling (13 h)", issuer: "Udemy · GameDev.tv", date: "24 Jul 2023", group: "Courses", pdf: true, verify: "https://ude.my/UC-8557ada7-9aaf-4cee-a588-31d28e311c45" },
  { slug: "", title: "Google Cloud Data Analytics Certificate", issuer: "Google Cloud", date: "", group: "Professional" },
  { slug: "", title: "Data Analytics Professional Pathway: Data Collection and Analysis", issuer: "IBM SkillsBuild · Credly", date: "Dec 2025", group: "Courses" },
];

// ── SKILLS (from the résumé; shown on the About page) ───────
export const skills = [
  ["Languages", ["Python", "TypeScript", "JavaScript", "Java", "C"]],
  ["Frameworks", ["React", "Node.js", "Express.js", "FastAPI", "REST APIs"]],
  ["Databases", ["PostgreSQL", "MySQL", "MongoDB", "SQL", "NoSQL"]],
  ["AI & GenAI", ["LangChain", "Ollama", "RAG", "LLMs", "ChromaDB", "Qdrant", "Computer vision"]],
  ["DevOps & cloud", ["Git", "GitHub Actions", "Docker", "Vercel", "AWS", "Linux"]],
  ["Testing", ["Pytest", "Vitest", "Playwright"]],
  ["Core CS", ["Operating systems", "Concurrent programming", "Scheduling algorithms", "Data structures", "Object-oriented design"]],
];
export const resume = { href: "/resume.pdf", updated: "Nov 2026" };

// ── PROJECTS ─────────────────────────────────────────────────
// featured: true → shown on the home page (order = order here)
export const projects = [
  {
    "slug": "hrms",
    "title": "HRMS",
    "full": "An HR system for companies in India",
    "page": "hrms",
    "tagline": "One HR system from the shift to the payslip: attendance, leave, payroll, hiring, learning and expenses, on the web, Windows and Android.",
    "year": "2026",
    "domain": "Full-stack · HR and payroll",
    "stack": ["TypeScript", "NestJS", "Fastify", "Prisma", "PostgreSQL 17", "React 19", "Vite", "Rust", "Tauri 2", "MCP", "Docker", "Terraform", "AWS"],
    "links": { "live": "https://hrms.porchezhian.in" },
    "stats": [["Modules", "24"], ["Services, each with its own database", "10"], ["Roles", "22"], ["Languages", "3"]],
    "summary": "An HR system made for India first: attendance, shifts, leave, payroll, hiring, learning, expenses and a helpdesk. It runs in the browser, on Windows and on Android, in English, Hindi and Tamil. The public demo is an invented company with made-up people and simulated money.",
    "app": {
      "try": "https://hrms.porchezhian.in/try",
      "version": "0.1.3",
      "windows": { "file": "/downloads/hrms/HRMS_0.1.3_x64-setup.exe", "size": "10.3 MB", "sha256": "49d24a54425a758385b87ac21109cbf03913b32ddd6d58f6d380cdd5343173b8" },
      "android": { "file": "/downloads/hrms/HRMS_0.1.3_android.apk", "size": "21.1 MB", "sha256": "e5cf7348f8b5ed23363c92db4269acd74dfd187b461c1d633d64f47dab097336" },
      // Not shown while null. For a current edition: { "file": "/downloads/hrms/…pdf", "size": "…", "edition": "…" }
      "handbook": null
    },
    "highlights": [
      "24 modules in one web application, from hiring to the last payslip.",
      "Ten services, each with a PostgreSQL database of its own.",
      "Whoever prepares a payroll run cannot approve it.",
      "Programs for Windows and Android, built with Rust and Tauri.",
      "An MCP server lets Claude, ChatGPT or Gemini work with the rights of the person who signed in.",
      "Not in production: the company is invented, all money is simulated, and the payroll rules have not been reviewed by a professional."
    ],
    "images": [
      ["/images/projects/hrms-home.webp", "The first page of HRMS: a greeting over blue hills, a check-in button, shortcuts and leave balances", 1600, 976, "Home"],
      ["/images/projects/hrms-phone.webp", "The same first page on a phone", 640, 1385, "Phone"],
      ["/images/projects/hrms-shifts.webp", "My shifts: open shifts to apply for and a calendar of the next four weeks", 1094, 904, "Shifts"],
      ["/images/projects/hrms-payroll.webp", "A payroll run in draft with its steps, totals and one-time payments", 1094, 900, "Payroll"],
      ["/images/projects/hrms-people.webp", "Workforce overview: headcount by department and branch, joiners, leavers and anniversaries", 1094, 904, "People"],
      ["/images/projects/hrms-hiring.webp", "Candidate pipeline with applicants in the steps Applied, Screening and Interview", 1094, 364, "Hiring"],
      ["/images/projects/hrms-payslip.webp", "A payslip in the Android app: net pay, earnings and deductions, marked as simulated", 640, 1422, "Payslip"],
      ["/images/projects/hrms-assistant.webp", "Claude Code asks for a day of leave: it shows the request and sends it only after a yes", 1100, 509, "Assistant"]
    ]
  },
  {
    "slug": "trost-district-arc",
    "title": "AOT: Trost District Arc",
    "full": "An unofficial Attack on Titan fan game",
    "page": "trost",
    "tagline": "A third-person fan game: cross a walled city on gas-driven cables, cut giants down at the nape and play as the Attack Titan.",
    "year": "2026",
    "domain": "Fan game · Unreal Engine 5, C++",
    "stack": ["Unreal Engine 5.9", "C++", "Python", "Blender", "HLSL materials", "Chaos cloth", "World Partition", "Slate"],
    "links": {
      "download": `${GH}/aot-trost-district-arc/releases/download/v1.0/AOT-Trost-District-Arc-1.0-win64.zip`,
      "release": `${GH}/aot-trost-district-arc/releases/tag/v1.0`
    },
    "stats": [["Houses in the town", "7,701"], ["Giants in it", "280"], ["Lines of C++", "27,500"], ["Automated tests", "113"]],
    "summary": "A free, unofficial Attack on Titan fan game for Windows. Stefan crosses a walled city of 2.5 square kilometres on gas-driven cables, fights giants by striking specific parts of the body, escorts the Attack Titan as he carries a boulder to the breach, and then plays as him.",
    "game": {
      "version": "1.0",
      "fileSize": "375 MB",
      "sha256": "EFD14816CD5F3AA4B24CD8B8E4E4274E4BA0A2190A187C066648C6AA7720388F",
      "town": "7,701 houses on 2.5 square kilometres",
      // The mission's planned streets, on the map's picture (1000 by 860).
      "route": "M38 316 29 336 30 653 275 668 291 699 340 728 333 803 342 789 349 785 480 784 537 777 595 759 653 729 696 700 736 666 767 632 795 592 816 550 829 508 837 467 841 407 925 421 936 431 960 430",
      "places": [[38, 316, "Meet him", "right"], [333, 803, "Boulder", "left"], [958, 430, "Breach", "left"]],
      "titanKeys": [
        ["Left click", "Punch. Hold 1.5 s for the deadly blow"],
        ["Space", "Seize a giant and slam it, or jump"],
        ["E", "Throw one, into the others if you can"],
        ["Q", "Scream: stuns those around you"],
        ["R", "Stomp"],
        ["Ctrl", "Kick"]
      ],
      "controls": [
        ["Space", "Swing (hold)"],
        ["Shift", "Sprint; in the air, auto travel"],
        ["Left click", "Cut, hold for a heavy one"],
        ["Right click", "Slow time and aim"],
        ["Q", "Block, late for a parry"],
        ["Ctrl", "Dodge"],
        ["E", "Refill, free people, break loose"],
        ["Tab", "Attack Titan and back"],
        ["Esc", "Map, settings, all keys"]
      ],
      "steps": [
        "Unpack the whole zip into a folder of its own.",
        "Start AOT.exe there. Do not move it away from the folders beside it.",
        "Windows does not know the file yet and may warn you: choose More info, then Run anyway."
      ],
      "requirements": [
        ["System", "Windows 10 or 11, 64-bit"],
        ["Graphics", "DirectX 12. Tested on an RTX 4050 Laptop and on Intel UHD, preset Low"],
        ["Disk", "About 510 MB unpacked"]
      ],
      "known": "This public edition has no music and no films, because those recordings are not mine to pass on. Most sound effects are placeholders, and the difficulty has had little play testing.",
      "bench": {
        "head": ["RTX 4050 Laptop, High, 1080p", "Intel UHD, Low, 720p at 67 %"],
        "rows": [["Street battle", "5.8 to 8.1 ms", "12.7 ms"], ["Above the roofs", "9.6 to 11.5 ms", "13.7 ms"], ["Playing the Titan", "8.7 to 9.4 ms", "9.1 ms"]]
      }
    },
    "highlights": [
      "Cable swinging solved as a pendulum in steps of 1/120 s or shorter, with speed carried through every arc.",
      "One shared brain for all giants; class, temper and build are data, so no two behave quite alike.",
      "A town of 7,701 houses, 1,049 streets and nine bridges, planned and built by Python scripts.",
      "All light is baked into two pictures and painted by unlit materials, so the game also runs on integrated graphics.",
      "280 giants and 30 squads exist as records and become actors only near the player.",
      "113 automated tests run the real game, many of them through its own keys."
    ],
    "sections": [
      { "h": "Light without lamps", "p": "There is not one light in the level. A script bakes the sun into two pictures of the town in about ten seconds: how high the shadow reaches at each spot, and how closed in it is. Walls, roofs, streets and characters all read the same two pictures and paint their own light and shade." },
      { "h": "A crowd made of records", "p": "280 giants and 30 squads of soldiers roam the town, but only those near you are real actors. The rest are records that keep moving from place to place, and nobody is allowed to appear while you are looking." },
      { "h": "A cable that keeps its promises", "p": "The swing is solved as a pendulum and swept through the world in steps of 1/120 of a second or shorter. Speed is turned along the arc only when the rope first pulls tight. Doing it on every step would create energy from nothing." },
      { "h": "Tests that play", "p": "113 automated tests run the real game. They press its keys, cross the town on cables, cut giants down, walk the whole mission, and measure whether a giant's feet slide on the cobbles." }
    ],
    "images": [
      ["/images/projects/trost-wall.webp", "Stefan in a red cape on the battlements, looking over the town at columns of smoke", 1920, 1080, "The wall"],
      ["/images/projects/trost-flight.webp", "Stefan flying on a cable above the market square, giants among the houses behind him", 1920, 1080, "Flight"],
      ["/images/projects/trost-nape.webp", "Stefan flying in towards the glowing nape of a giant that looks away", 1920, 1080, "The nape"],
      ["/images/projects/trost-street.webp", "Stefan on a cobbled avenue, facing a fifteen metre giant between the houses", 1920, 1080, "The street"],
      ["/images/projects/trost-titan.webp", "The Attack Titan screaming against a blue sky, seen from below", 1920, 1080, "Attack Titan"],
      ["/images/projects/trost-roofs.webp", "Red roofs and a stone tower under the city wall", 1920, 1080, "Roofs"],
      ["/images/projects/trost-river.webp", "The sun on the river that runs through the town", 1920, 1080, "River"],
      ["/images/projects/trost-pair.webp", "Stefan in the air between two giants", 1920, 1080, "Two giants"],
      ["/images/projects/trost-map.webp", "Map of the walled town with the river through its middle", 1600, 1376, "Map"]
    ]
  },
  {
    "slug": "aros",
    "title": "AROS",
    "full": "Autonomous Research Orchestrator System",
    "tagline": "Researches a topic end to end, reads the key papers in full and proposes directions backed by verified quotes.",
    "year": "2026",
    "domain": "AI agents · Research tooling",
    "featured": true,
    "stack": [
      "Python 3.12",
      "FastAPI",
      "React 19",
      "PostgreSQL",
      "Qdrant",
      "Neo4j",
      "Ollama",
      "MCP",
      "Docker"
    ],
    "links": {
      "repo": `${GH}/aros`
    },
    "stats": [
      [
        "Key papers found (recall)",
        "95.8%"
      ],
      [
        "Finding quotes verified verbatim",
        "253/253"
      ],
      [
        "Typical run",
        "about 10 min"
      ]
    ],
    "summary": "AROS takes a research topic and collects papers, canonical works, code, patents, datasets and trends, then reads the key papers in full. It records what works, what does not and what is still open, each finding backed by a quote checked against the paper. It is built for researchers starting in a new field who need a traceable map of it, not an unchecked summary.",
    "highlights": [
      "Every finding carries a quote that is checked verbatim against the paper: 253 of 253 verified in evaluation.",
      "Evaluated across five end-to-end topics: 95.8% recall of 24 gold canonical works, 94.8% precision and 83.3% of claims supported by the evidence.",
      "Finds foundational works that never use the topic's words (REALM, DPR, RETRO for RAG) through the citation graph.",
      "Each analysis stage is checked for completeness, grounding, originality and claim support, and sent back with the exact problems when it falls short.",
      "Proposes 4 to 8 research directions, each tied to verified limitations by id, plus the questions that decide between them.",
      "Runs on any local or hosted model, or lets Claude or ChatGPT write the dossier through its MCP tools under the same checks.",
      "Six collectors run in parallel and any one can fail without failing the run; an evidence gate stops runs with too little or off-topic evidence."
    ],
    "sections": [
      {
        "h": "How a run works",
        "p": "Six sources are collected in parallel, then an evidence gate decides whether there is enough on-topic material to continue. Evidence is embedded into Qdrant and linked in a Neo4j graph, while the 12 key papers are downloaded and read for results, limitations and future work. The analysis stages then move from gaps to directions, novelty, patents and a final report, each one checked against the evidence before it is stored."
      },
      {
        "h": "Evaluation",
        "p": "An evaluation harness scores live runs against gold sets of canonical works and fixed acceptance criteria. In the latest round all five topic runs graded pass and 14 of 15 criteria were met. A confirmation run on a held-out topic finished in 9.5 minutes, found 6 of 6 key papers and read all 12 papers in full."
      }
    ],
    "images": [
      [
        "/images/projects/aros-directions.webp",
        "Research directions with the questions that decide between them",
        1440,
        900
      ],
      [
        "/images/projects/aros-sources-read.webp",
        "Sources read with verified quotes",
        1440,
        900
      ],
      [
        "/images/projects/aros-run-overview.webp",
        "Run overview: stage timeline and quality",
        1440,
        1623
      ],
      [
        "/images/projects/aros-report.webp",
        "Report with linked finding ids",
        1440,
        900
      ],
      [
        "/images/projects/aros-new-research.webp",
        "Starting a run",
        1440,
        900
      ]
    ]
  },
  {
    "slug": "tudari",
    "title": "Tudari",
    "full": "Local-first AI study workspace",
    "tagline": "A study workspace with notes, sketching, Kanban, streaks and AI quizzes that keeps working offline.",
    "year": "2026",
    "domain": "Full-stack · Offline-first",
    "featured": true,
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "IndexedDB",
      "Deno Edge Functions",
      "React-Konva",
      "Radix UI",
      "Vitest"
    ],
    "links": {
      "repo": `${GH}/Tudari`,
      "live": "https://tudari.porchezhian.in"
    },
    "summary": "Tudari puts the tools a student juggles into one workspace: rich-text notes with a sketch canvas, Kanban boards, study logs and an AI study companion. It is built local-first, so a dropped connection does not stop the work. Changes are queued on the device and synced to Supabase when the network returns.",
    "highlights": [
      "Offline-first sync engine: an offlineSupabase wrapper intercepts every query, serves reads from IndexedDB when offline and applies filters (eq, gte, lte, order) locally.",
      "Offline writes go into a pending-operations store and are replayed against Supabase Postgres in order once the device is back online.",
      "AI note summaries and multiple-choice quizzes run in Supabase Deno Edge Functions, so API keys never reach the browser.",
      "Canvas editor built on React-Konva, with brush, highlighter, eraser and geometric tools beside the rich-text editor.",
      "Kanban boards link tasks and priorities to projects.",
      "Productivity analytics turn study-session logs into daily metrics, streaks and badges.",
      "Unit and integration tests in Vitest; deployed on Vercel with SPA routing rewrites."
    ],
    "sections": [
      {
        "h": "How it works",
        "p": "Pages never call Supabase directly. They go through a wrapper that checks whether the device is online. Online, it fetches from Postgres and caches the rows in IndexedDB. Offline, it answers from the cache, hands back temporary IDs for new records, and queues each write for replay when the connection comes back."
      }
    ],
    "images": [
      [
        "/images/projects/tudari-home-page.webp",
        "Home Dashboard",
        1600,
        723
      ],
      [
        "/images/projects/tudari-productivity.webp",
        "Productivity Analytics",
        1600,
        723
      ],
      [
        "/images/projects/tudari-note-editor.webp",
        "Note Editor",
        882,
        868
      ],
      [
        "/images/projects/tudari-quiz.webp",
        "Quiz Completion",
        1560,
        861
      ],
      [
        "/images/projects/tudari-projects-kanban-view.webp",
        "Kanban View",
        1600,
        727
      ],
      [
        "/images/projects/tudari-logs.webp",
        "Activity Logs",
        1600,
        723
      ]
    ]
  },
  {
    "slug": "lpg-catering-intelligence",
    "title": "LPG Catering Intelligence",
    "full": "Predict · Optimise · Forecast",
    "tagline": "ML and linear programming that size LPG orders for caterers and flatten demand peaks for dealers.",
    "year": "2026",
    "domain": "Machine learning · Operations research",
    "featured": true,
    "stack": [
      "Python",
      "scikit-learn",
      "pandas",
      "SciPy (HiGHS)",
      "FastAPI",
      "Chart.js",
      "Docker",
      "GitHub Actions"
    ],
    "links": {
      "repo": `${GH}/LPG-Optimized`
    },
    "stats": [
      [
        "Consumption model R²",
        "0.9972"
      ],
      [
        "Stockout ROC-AUC",
        "0.7865"
      ],
      [
        "Peak flattening",
        "up to 28%"
      ]
    ],
    "summary": "Large caterers in India work on thin margins: running out of LPG mid-event stops the kitchen, and over-ordering locks cash in idle cylinders. Dealers, meanwhile, take hundreds of last-minute orders in wedding and festival seasons. This system predicts event-level gas use, plans each caterer's orders and forecasts regional demand for dealers.",
    "highlights": [
      "Gradient Boosting regressor (R² 0.9972) blended 70/30 with a rule-based physics floor, so out-of-distribution events never get an unsafely low estimate.",
      "Multi-event cylinder allocation under budget and capacity limits with SciPy's HiGHS LP solver, falling back to a rule-based plan if the LP is infeasible.",
      "Leakage-free stockout classifier: experience features removed from a 40-feature set because they defined the target, giving an honest ROC-AUC of 0.7865.",
      "Regional layer rolls orders into 30-day demand curves and shifts low-risk bookings one or two days earlier, flattening dealer peaks by up to 28%.",
      "Per-caterer safety buffers based on experience, stockout risk flags and exact recommended order dates.",
      "Data pipeline joins government price data, Kaggle event-wastage data and 6,800+ parsed recipes for cooking intensity.",
      "FastAPI service with a dark-theme dashboard, one CLI for pipeline, training, tests and API, Docker Compose and CI on every push."
    ],
    "sections": [
      {
        "h": "How it works",
        "p": "Three layers sit behind one FastAPI server. Layer 1 predicts consumption for a single event and adds an experience-based safety buffer. Layer 2 aggregates bookings across a region and smooths the peaks. Layer 3 solves a linear program that minimises cost and waste across many events within a fixed budget."
      },
      {
        "h": "Why I built it",
        "p": "When the Israel–Iran conflict disrupted LPG supply, even our hostel mess felt it. That made me look at the bigger version of the problem: caterers across India have no reliable way to predict how much gas an event will burn, so they either run out mid-service or lock up cash in idle cylinders."
      }
    ],
    "images": [
      [
        "/images/projects/lpg-catering-intelligence-screenshot-2026-06-27-173538.webp",
        "Main Analytics Dashboard",
        1600,
        692
      ],
      [
        "/images/projects/lpg-catering-intelligence-screenshot-2026-06-27-173606.webp",
        "Single Event Predictor Form",
        1600,
        719
      ],
      [
        "/images/projects/lpg-catering-intelligence-screenshot-2026-06-27-173623.webp",
        "Multi-Event LP Optimizer Queue",
        1600,
        719
      ],
      [
        "/images/projects/lpg-catering-intelligence-screenshot-2026-06-27-173719.webp",
        "Regional Forecast Simulation",
        1600,
        723
      ]
    ]
  },
  {
    "slug": "last-mile-delivery-tracker",
    "title": "Last-Mile Delivery Tracker",
    "full": "Delivery management platform",
    "tagline": "Orders, zones, rate cards, agent assignment and an auditable tracking timeline for customers, agents and admins.",
    "year": "2026",
    "domain": "Full-stack · Logistics",
    "featured": true,
    "stack": [
      "Node.js",
      "Express",
      "TypeScript",
      "Prisma",
      "SQLite / PostgreSQL",
      "React",
      "Vite",
      "JWT",
      "Nodemailer"
    ],
    "links": {
      "repo": `${GH}/last-mile-delivery-tracker`,
      "live": "https://last-mile.porchezhian.in"
    },
    "summary": "A three-sided delivery platform. Customers place orders with an auto-calculated charge, admins configure zones and rate cards and assign agents, and agents move orders through delivery. Customers get an email at every status change, a full tracking timeline, and a reschedule flow when a delivery fails.",
    "highlights": [
      "Order status state machine with an explicit transition map; every change writes to an append-only, immutable audit table that powers the tracking timeline.",
      "Rate engine driven entirely by admin-configured rows: volumetric vs actual billable weight, intra or inter-zone rate cards, and flat or percentage COD surcharges.",
      "Quotes are shown before confirmation and persisted on the order, so later rate-card edits never change a placed order's price.",
      "Auto-assignment prefers agents in the drop zone, then the pickup zone, then any available agent, with haversine re-ranking ready for live GPS.",
      "Failed deliveries loop through a reschedule flow that clears the agent and keeps its own audit trail.",
      "Email on every status change via Nodemailer, with every attempt logged; SMS is stubbed so the app runs end to end without credentials.",
      "JWT auth with role guards for customers, agents and admins; SQLite by default and a Prisma schema ready for Postgres."
    ],
    "sections": [
      {
        "h": "Architecture",
        "p": "The rate engine, zone service, assignment service, order-status service and notification service each live in their own module, apart from the HTTP layer. Zones are detected by mapping each pre-registered area and pincode to exactly one zone, so lookup is deterministic with no address parsing. The repo includes a system-design write-up and seed data for every role."
      }
    ]
  },
  {
    "slug": "nutrimess",
    "title": "NutriMess",
    "full": "Hostel mess, digitised",
    "tagline": "Menus, nutrition, allergens, night-mess pre-orders and feedback analytics for a college hostel mess.",
    "year": "2026",
    "domain": "Full-stack · Mobile-first",
    "featured": true,
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL RLS",
      "SheetJS",
      "Recharts"
    ],
    "links": {
      "repo": `${GH}/nutrimess`,
      "live": "https://nutrimess.vercel.app"
    },
    "summary": "Built with Team Titans at Solvathon '26, a hostel hackathon about improving life in hostels. NutriMess is a mobile-first web app that shows students the week's menu for their block and caterer, with calories, macros, ingredients and allergen labels on every dish. Night-mess meals can be pre-ordered, and caterers and admins get dashboards on satisfaction and waste.",
    "highlights": [
      "Order status pushed to students in under 500 ms through Postgres change listeners over WebSockets.",
      "Row Level Security on every table: students only see dishes from their own caterer and profiles from their own block.",
      "Dietary profiles (Veg, Non-Veg, Vegan, Jain) and allergen cross-matching that block conflicting orders.",
      "Night-mess pre-ordering with a countdown to opening, automatic tokens and a live Received, Preparing, Ready tracker.",
      "Caterers upload a weekly Excel template and SheetJS ingests the whole schedule in bulk.",
      "Admin analytics in Recharts on meal satisfaction, feedback history, dietary spread and waste suggestions.",
      "Student signup restricted to university email domains, with database triggers mapping users to roles."
    ],
    "sections": [
      {
        "h": "Team",
        "p": "Built with Thejeesh G, Ramya Nakshathra, Sushil Thrambakesh R and Shruti S. The team repository lives on Shruti's GitHub (shhruti-me/nutrimess)."
      }
    ],
    "images": [
      [
        "/images/projects/nutrimess-student-dashboard.webp",
        "Student Dashboard",
        1600,
        773
      ],
      [
        "/images/projects/nutrimess-weekly-menu.webp",
        "Weekly Menu",
        1600,
        773
      ],
      [
        "/images/projects/nutrimess-student-profile.webp",
        "Student Profile",
        1600,
        774
      ],
      [
        "/images/projects/nutrimess-announcements.webp",
        "Announcements",
        1600,
        774
      ]
    ]
  },
  {
    "slug": "rtos-emulator",
    "title": "RTOS Emulator",
    "full": "A real-time kernel, simulated in C",
    "tagline": "Six schedulers, priority-inversion protocols, deadlock recovery and power management, with a live terminal UI.",
    "year": "2026",
    "domain": "Systems · Real-time kernels",
    "featured": true,
    "stack": [
      "C99 / C11",
      "Make",
      "ANSI terminal UI",
      "Python test harness"
    ],
    "links": {
      "repo": `${GH}/RTOS-Emulation`
    },
    "stats": [
      [
        "Schedulers",
        "6"
      ],
      [
        "Benchmark",
        "500 ticks"
      ],
      [
        "Managed heap",
        "8 KB"
      ]
    ],
    "summary": "A portable, deterministic emulator of a real-time operating system kernel, written to study how real-time embedded systems schedule and synchronise work. Scheduling, synchronisation, memory management, deadlock handling, interrupts and power management live in one C codebase. It runs on Windows, Linux and macOS with a multi-panel, colour-coded ANSI dashboard.",
    "highlights": [
      "Six hot-swappable schedulers: Round-Robin, FCFS, SRTF, Priority Preemptive, Earliest Deadline First and Rate Monotonic.",
      "Deadlock detection by three-colour DFS on a Resource Allocation Graph, Banker's safety algorithm, and recovery by preempting the lowest-priority victim.",
      "Priority Inheritance and Priority Ceiling protocols on mutexes, plus highest-priority handoff, to prevent priority inversion.",
      "Custom first-fit heap over an 8 KB block with splitting, coalescing, 8-byte alignment and 0xDEADBEEF canaries to catch overflows and double-frees.",
      "Power management across 4 virtual cores: C-states and DVFS scaling from 100 to 800 MHz by deadline urgency.",
      "Simulated IRQs, message queues, software timers, a stack-overflow guard and a starvation watchdog.",
      "Headless benchmark runs a reproducible 500-tick workload on a deterministic PRNG and compares all six schedulers; a Python suite checks the metrics."
    ],
    "sections": [
      {
        "h": "Architecture",
        "p": "The kernel engine, platform shims, terminal UI and entry point are separate modules sharing one header. Platform shims hide keyboard input and timers for Windows and POSIX, so the same code builds with GCC, Clang or MSVC. While it runs, keys hot-swap schedulers, inject interrupts or deadlocks, force stack overflows and export the trace to CSV."
      }
    ],
    "images": [
      [
        "/images/projects/rtos-emulator-normal-working.webp",
        "Normal Working TUI",
        917,
        647
      ],
      [
        "/images/projects/rtos-emulator-edf.webp",
        "EDF Scheduling TUI",
        912,
        665
      ],
      [
        "/images/projects/rtos-emulator-deadlock-injection.webp",
        "Deadlock Injection TUI",
        918,
        675
      ]
    ]
  },
  {
    "slug": "advanced-web-filter",
    "title": "Multi-Level Web Filter",
    "full": "Website, page and element filtering in Chrome",
    "tagline": "A Chrome extension that filters ads, trackers, malicious and adult content at three levels, entirely on-device.",
    "year": "2026",
    "domain": "Browser extension · Web security",
    "stack": [
      "Chrome MV3",
      "JavaScript",
      "declarativeNetRequest",
      "Node.js",
      "Playwright",
      "Python"
    ],
    "links": {
      "repo": `${GH}/Multi-Level-Web-Filter`
    },
    "stats": [
      [
        "Good sites wrongly blocked",
        "0 / 30"
      ],
      [
        "Ad-server requests removed",
        "94.5%"
      ],
      [
        "Domains covered",
        "383,933"
      ]
    ],
    "summary": "Multi-Level Web Filter is a Manifest V3 extension that decides at three levels: is the website bad, is this page bad, and which elements on a good page are bad. It removes ads, trackers, malware, phishing and adult content while keeping layouts, comments, video, logins and pages about sensitive subjects intact. Everything runs locally in the browser, with no server, telemetry or remote code.",
    "highlights": [
      "Evaluated in real Chromium with Playwright: precision 1.000 and recall 0.813 across public ad-blocker test sites, with zero false positives on any site.",
      "An offline ground-truth suite maps real domain names to a local HTTPS server and scores all three levels with known labels; without the extension, recall drops to near zero.",
      "13,826 declarativeNetRequest rules compiled from EasyList, EasyPrivacy and other public lists, kept far below Chrome's 30,000-rule guarantee.",
      "A local explicit-text classifier (logistic regression scored in JavaScript) blurs single paragraphs: precision 1.000, recall 0.974 on an unseen source.",
      "Flagged 0 of 1,727 encyclopedia paragraphs on sexual health, crime and the adult industry.",
      "Tells script popups apart from user-clicked links, so only ad popups are closed.",
      "Every Tranco top-10k site the rules would block was reviewed by hand, and false positives moved to an allowlist."
    ],
    "sections": [
      {
        "h": "How it works",
        "p": "Level 1 uses host rules to redirect bad websites to a block page and drop requests to ad, tracker, malware and phishing hosts. Level 2 adds URL-pattern rules and in-page signals such as adult labels, adult ad networks and the share of explicit text. Level 3 hides ad elements and media from bad hosts, blurs explicit paragraphs and closes script popups."
      },
      {
        "h": "Evaluation",
        "p": "Every number comes from a generated test report run in real Chromium with the extension loaded. Suites cover an offline ground-truth set, public ad-blocker test sites, 30 popular real websites and unlisted adult sites. On the 30 popular sites, no page was wrongly blocked and visible ad iframes went from 5 to 0."
      }
    ]
  },
  {
    "slug": "ffcs-sniper",
    "title": "VITC FFCS Sniper",
    "full": "Course-slot sniper for VIT Chennai",
    "tagline": "A desktop app that registers or swaps a VTOP course slot the moment a seat opens.",
    "year": "2025",
    "domain": "Automation · Desktop app",
    "stack": [
      "Python",
      "Tkinter",
      "requests",
      "BeautifulSoup",
      "Pillow",
      "PyInstaller"
    ],
    "links": {
      "repo": `${GH}/VITC-FFCS-Sniper`
    },
    "summary": "A desktop tool for VIT Chennai students during FFCS and add/drop. It logs in to VTOP, lists every slot, venue, faculty and seat count, then polls the slot you want and registers or swaps the instant a seat opens. It works even for slots that are full or hidden.",
    "highlights": [
      "Modify mode loads alternative slots even when they are full or have no radio button, then waits until VTOP exposes one and submits the change.",
      "Automates VTOP login, including the base64 captcha image and the secondary progress captcha.",
      "Registration mode loads categories and subjects dynamically and polls the slot API until seats are above zero.",
      "Multithreaded: all network work runs in background threads while the Tkinter UI and live log stay responsive.",
      "Passwords are never stored, and each run uses an isolated session.",
      "Packaged as a standalone executable with PyInstaller."
    ],
    "sections": [
      {
        "h": "Why I built it",
        "p": "I woke up one morning thinking about how my classmates stay up refreshing VTOP for a seat during FFCS and add/drop. By that night the app was built. I released it on the last day of add/drop as a barebones v1 and opened it to contributions."
      }
    ]
  },
  {
    "slug": "infinite-pot",
    "title": "Infinite Pot",
    "full": "Build a business. Build a life.",
    "tagline": "A 2.5D life-and-business sim in lit voxel dioramas: a pot that never empties, and the question of when enough is enough.",
    "year": "2026",
    "domain": "Indie game · 2.5D voxel life sim",
    "stack": [
      "Python",
      "PySide6",
      "moderngl",
      "OpenGL 3.3",
      "GLSL",
      "pygame",
      "PyInstaller",
      "pytest"
    ],
    "links": {
      "download": `${GH}/infinite-pot/releases/download/v1.0/InfinitePot-1.0-win64.zip`,
      "release": `${GH}/infinite-pot/releases/tag/v1.0`,
      "repo": `${GH}/infinite-pot`
    },
    "stats": [
      [
        "Voxel dioramas",
        "15"
      ],
      [
        "Business tiers",
        "5"
      ],
      [
        "Story endings",
        "6"
      ],
      [
        "Automated tests",
        "~425"
      ]
    ],
    "summary": "Your grandmother left you a black iron pot that is never empty, and a note: \"Feed people. Don't count the bowls.\" You arrive in Oakhaven with sixty dollars and a borrowed handcart. Food is never the problem: time, energy, money and relationships are. Grow from a pushcart to The Hearth & Cauldron while trying to keep the life around the business intact.",
    "game": {
      "version": "1.0",
      "fileName": "InfinitePot-1.0-win64.zip",
      "fileSize": "114.4 MB",
      "platform": "Windows 10 / 11 (64-bit)",
      "renderer": "OpenGL 3.3 (or --soft fallback)",
      "sha256": "49ADFD46B05C6418172881B17124D15FE4462CA7EC96C491CC25008D4A57DB45",
      "hook": "Every hour you spend at the pot is an hour you don't spend anywhere else. When is enough, enough?",
      "pillars": [
        {
          "k": "The Pot & The Clock",
          "t": "Morning prep, live service, open evenings",
          "p": "Set your hours, pricing and staff each morning. Run real-time service at 1×–4× speed as customers queue, dine and pay, then spend evenings walking Oakhaven — every trip takes 20 minutes."
        },
        {
          "k": "Hearth Cooks the Soup",
          "t": "Your life is a mechanic, not flavour text",
          "p": "Hearth tracks friends, rest, kept promises and days off. The pot cooks with it: a full heart yields golden meals people remember, while overwork turns the soup thin and grey."
        },
        {
          "k": "Keep the Place Going",
          "t": "Spills, weeds, snow and renovations",
          "p": "Wipe spills, wash bowls, clear weeds and shovel snow yourself or hire staff to pick up jobs. Repair benches, lay gravel paths, wax floors and fend off the health inspector."
        },
        {
          "k": "Oakhaven & Its People",
          "t": "Three romances, townsfolk and a rival",
          "p": "Every choice carries a tone that characters hear differently across Trust, Comfort, Spark and Respect. Date Clara, Sarah or Victoria, win over regulars, and face Chef Sebastian's Bistro Gourmet."
        },
        {
          "k": "Arrange Every Space",
          "t": "Press E to make your shop and home yours",
          "p": "Pick up, rotate and place fittings, tables, lanterns and 15 decor pieces anywhere at work or in Willow Cottage. Seats, lights and pathfinding adapt to your layout."
        },
        {
          "k": "Six Distinct Endings",
          "t": "Retire on your own terms — or push too far",
          "p": "From day 50 you can hang up your apron for The Quiet Life, The Respected Tycoon, A Full Table, The Little Cart, Lonely Success or The Pot Still Simmers."
        }
      ],
      "tiers": [
        ["01", "The Pushcart", "$60 start · Lamp Street · do everything yourself"],
        ["02", "The Food Cart", "Real wheels, striped awning & four stools"],
        ["03", "Market Stall", "Covered pitch on Market Row with wash rack"],
        ["04", "Edge-of-Town Shop", "Indoor booths, dessert case, staff & dishwasher"],
        ["05", "The Hearth & Cauldron", "Full restaurant, stage, cellar & Founder's Cook-Off"]
      ],
      "steps": [
        ["Download the ZIP", "Grab InfinitePot-1.0-win64.zip (114.4 MB) directly from the GitHub v1.0 release."],
        ["Extract the folder", "Unzip anywhere (Desktop or Games folder). Keep the InfinitePot folder contents together."],
        ["Launch InfinitePot.exe", "Double-click InfinitePot.exe. If Windows SmartScreen asks, choose More info → Run anyway."]
      ],
      "requirements": [
        ["OS", "Windows 10 or 11 (64-bit)"],
        ["Graphics", "OpenGL 3.3 GPU (or run InfinitePot.exe --soft)"],
        ["Storage", "~300 MB free space after unzipping"],
        ["Saves", "%APPDATA%\\Infinite Pot\\InfinitePot\\saves"]
      ],
      "controls": [
        ["Mouse", "Play almost everything by click"],
        ["Space / 1–3", "Pause or set 1× / 2× / 3× service speed"],
        ["M / J / B / H", "Town Map, Journal, Business & Home panels"],
        ["E (then R / wheel)", "Move & rotate furniture and decor"],
        ["F10 / F11 / Esc", "Sandbox presets, fullscreen & menu"]
      ]
    },
    "highlights": [
      "Custom moderngl OpenGL 3.3 renderer: a 2048² sun and moon shadow map, a lit HDR pass with 32 point lights, rippling fresnel water, bloom, god rays, tilt-shift depth of field, Orton glow and ACES tonemapping.",
      "Fifteen voxel dioramas built entirely in code, with per-texel materials and baked ambient occlusion, cached as meshes and rebuilt automatically when source changes.",
      "Strategy bots play whole 120-day games to guard the economy balance; every number lives in one balance.json file.",
      "Dialogue is data: nested scene nodes run by a small interpreter, identical across the live UI, the bots and the test suite.",
      "A content linter plays every scene down every branch, and headless rendering checks every diorama across hours and weather.",
      "The simulation core is pure Python with no Qt dependency, cleanly decoupled from the 3D renderer and the PySide6 interface.",
      "Packaged as a standalone Windows build with PyInstaller (tools/ship.py), plus an in-game F10 Sandbox for jumping to any stage."
    ],
    "sections": [
      {
        "h": "How it plays",
        "p": "Each day is a clock: mornings for planning, real-time service with customers who queue, sit, eat and pay, and evenings in town. Five business tiers bring more customers but also rent, wages and upkeep. A Hearth meter tracks your life, and the pot cooks with it, so overwork and broken promises make the soup worse. A rival chef, three romances and six endings turn the economy into a story about balance."
      },
      {
        "h": "Rendering & architecture",
        "p": "Each diorama is one static mesh of visible voxel faces, plus gated meshes for things that come and go, such as upgrades, mess and lamplit windows. Interiors have invisible walls and roofs that still cast shadows, so daylight enters only through windows. People are posed voxel rigs, and particles such as rain, snow and embers are tiny voxels."
      }
    ],
    "images": [
      [
        "/images/projects/infinite-pot-title.webp",
        "Title screen — lit dusk meadow in Oakhaven with tilt-shift depth of field",
        1924,
        1055,
        "Title"
      ],
      [
        "/images/projects/infinite-pot-restaurant.webp",
        "The Hearth & Cauldron — Tier 5 restaurant at golden hour with candlelit tables",
        1600,
        900,
        "Restaurant"
      ],
      [
        "/images/projects/infinite-pot-pushcart.webp",
        "The Pushcart — Day 1 real-time service on Lamp Street",
        1924,
        1055,
        "Service"
      ],
      [
        "/images/projects/infinite-pot-tavern.webp",
        "The Copper Kettle — lamplight, hearthfire and evening town regulars",
        1924,
        1055,
        "Tavern"
      ],
      [
        "/images/projects/infinite-pot-riverside.webp",
        "Willow Bridge — rippling water reflecting the sky and lantern at dusk",
        1600,
        900,
        "Riverside"
      ],
      [
        "/images/projects/infinite-pot-dialogue.webp",
        "Market Row — voxel character portraits and four-facet relationship choices",
        1924,
        1055,
        "Dialogue"
      ],
      [
        "/images/projects/infinite-pot-map.webp",
        "Oakhaven Map — interactive miniature diorama model for evening travel",
        1924,
        1055,
        "Town Map"
      ],
      [
        "/images/projects/infinite-pot-shop-service.webp",
        "Edge-of-Town Shop — hired staff and friends pitching in during busy service",
        1924,
        1055,
        "Shop Tier"
      ]
    ]
  },
  {
    "slug": "stream-nest",
    "title": "StreamNest",
    "full": "Self-hosted video streaming",
    "tagline": "A Go server that shares a folder of videos over HTTP, with seeking and subtitle discovery.",
    "year": "2026",
    "domain": "Networking · Self-hosting",
    "stack": [
      "Go",
      "net/http",
      "JSON"
    ],
    "links": {
      "repo": `${GH}/Stream-Nest`
    },
    "summary": "StreamNest streams the videos on your own machine to any browser or player on your network. Point it at a folder and it serves a browsable library and the files themselves. This is the Phase 1 scaffold: the Go server works today, and the client, auth and remote access are planned in order.",
    "highlights": [
      "HTTP range-request serving through http.ServeContent, so seeking works straight away in a browser <video> tag or VLC.",
      "A /library endpoint that walks the shared folder and returns it as a JSON tree.",
      "Subtitle files are discovered automatically and attached to their matching video, not listed as separate entries.",
      "Shared root set with one environment variable, STREAMNEST_ROOT.",
      "Code split into internal packages for the folder walker and the streaming handler.",
      "Planned next: a React client, SQLite for users and folder permissions, JWT auth, then a WireGuard/tsnet spike for remote access."
    ],
    "sections": [
      {
        "h": "How it works",
        "p": "The entrypoint wires up two routes. /library walks the shared folder, pairs subtitles with their videos and returns a JSON tree. /stream/<path> serves the file with Range header support, so playback can start and seek without downloading the whole video. There is no auth yet, so it is meant for local testing on a LAN."
      }
    ]
  },
  {
    "slug": "video-to-3d",
    "title": "Video to 3D AI",
    "full": "Motion capture from a single video",
    "tagline": "Animates any 3D character to move like a dancer in an ordinary video, on CPU, with no mocap hardware.",
    "year": "2026",
    "domain": "Computer vision · 3D animation",
    "stack": [
      "Python",
      "PyTorch",
      "RTMPose",
      "YOLOX",
      "MotionBERT",
      "MediaPipe",
      "ONNX",
      "Blender",
      "PyQt"
    ],
    "links": {
      "repo": `${GH}/Video-to-3D-AI`
    },
    "stats": [
      [
        "PA-MPJPE vs ground truth",
        "55–60 mm"
      ],
      [
        "Limb direction error",
        "18.3–19.6°"
      ],
      [
        "Tracking speed on CPU",
        "~0.3 s/frame"
      ]
    ],
    "summary": "Video to 3D AI takes a video of a person dancing and a 3D character model, rigs the model if needed and animates it to move like the person. It is for anyone who wants character animation from footage without a motion-capture suit, a studio or a GPU. Output is an animated GLB, FBX or Blender file, with optional preview and side-by-side videos.",
    "highlights": [
      "Ensemble 3D pipeline: RTMPose 2D keypoints lifted with MotionBERT and averaged with MediaPipe 3D, cutting PA-MPJPE from 74–78 mm to 55–60 mm against ground truth.",
      "Benchmarked on a rendered 438-frame samba with known joints, scored on limb error, PA-MPJPE, facing error, jitter and foot skating.",
      "Finds humanoid bones by skeleton shape rather than names, tested on Mixamo, CesiumMan, RobotExpressive and Rigify, VRM and Unreal naming.",
      "Auto-rigs unrigged models with skeleton fitting and heat-weight skinning that survives clothes, open shells and anatomy models.",
      "A person detector and tracker follow one chosen dancer through group choreography.",
      "Retargeting keeps root motion with feet on the floor and is near exact when fed perfect 3D: 2.3° limb error.",
      "Degrades gracefully: falls back to MediaPipe-only tracking or MediaPipe 3D when optional packages are missing."
    ],
    "sections": [
      {
        "h": "How it works",
        "p": "A YOLOX detector and tracker lock onto one dancer, and RTMPose extracts 2D body and foot keypoints. MotionBERT lifts them to 3D using about 8 seconds of context, and the result is averaged with MediaPipe's 3D, then levelled and smoothed. Headless Blender maps or builds the rig and retargets every frame from limb directions and hip, chest and head orientation."
      },
      {
        "h": "Limits",
        "p": "It works best with the dancer fully in frame, a mostly static camera and the face visible at least some of the time. Depth is less precise than sideways motion, and fingers and facial animation are not captured. Tracking takes about 2 to 3 minutes for a 15 second clip on CPU."
      }
    ],
    "images": [
      [
        "/images/projects/video-to-3d-demo.webp",
        "Dance video (left) driving an auto-rigged 3D model, front and side view",
        800,
        212
      ]
    ]
  },
  {
    "slug": "food-detective",
    "title": "Food Detective",
    "full": "Food-label reader for kids",
    "tagline": "Scan a food label, see which ingredients are safe, and how many servings a child can have per day.",
    "year": "2026",
    "domain": "Computer vision · Health education",
    "stack": [
      "Python",
      "EasyOCR",
      "OpenCV",
      "FastAPI",
      "Tkinter",
      "HTTPX",
      "RapidFuzz",
      "SQLite",
      "Pytest"
    ],
    "links": {
      "repo": `${GH}/Food-Detective`
    },
    "stats": [
      [
        "Cached scan",
        "~0.05 s"
      ],
      [
        "Fresh scan",
        "1.5–4 s"
      ],
      [
        "Public APIs queried",
        "4"
      ]
    ],
    "summary": "Ingredient lists hide additives behind chemical names and E-numbers. Food Detective is a desktop app that helps children aged 6 to 12 and their parents understand what is in packaged food, and turns intake limits into a number of servings. It runs entirely on free, public data, with no paid AI services or API keys.",
    "highlights": [
      "Adaptive OCR pipeline: OpenCV bilateral filtering and CLAHE clean up curved, unevenly lit labels before EasyOCR reads them, with a Pillow fallback if OpenCV is missing.",
      "RapidFuzz corrects OCR misreads against a known vocabulary, for example \"barlev\" to \"barley\".",
      "Queries OpenFoodFacts, OpenFDA, Wikipedia and Wikidata in parallel with asyncio.gather.",
      "Scores each ingredient as Safe, Caution, Avoid or Toxic/Not Food using word-boundary matching.",
      "Serving calculator reads serving size, sugar, sodium and saturated fat from the label and works out safe daily servings for a 20 kg reference child.",
      "Results stream to the Tkinter GUI over server-sent events from a local FastAPI server, with a thread-safe queue keeping the interface responsive.",
      "SQLite cache with a 90-day TTL and background cleanup makes repeat scans near instant."
    ],
    "sections": [
      {
        "h": "Architecture",
        "p": "The Tkinter desktop app launches a local FastAPI server and listens to it over an SSE stream. The server runs OCR in a thread, then looks each ingredient up in the SQLite cache or the public APIs. A kid-friendly explainer rewrites scientific summaries in simple words, such as \"made in a lab\" instead of \"synthesised\"."
      }
    ]
  },
  {
    "slug": "personal-ai-tutor",
    "title": "Personal AI Tutor",
    "full": "A tutor grounded in your own textbooks",
    "tagline": "A local-first RAG tutor that answers only from your PDFs and cites the page it used.",
    "year": "2026",
    "domain": "LLM · RAG",
    "stack": [
      "Python",
      "Ollama (qwen3:8b)",
      "nomic-embed-text",
      "LangChain",
      "ChromaDB",
      "FastAPI",
      "Streamlit",
      "Docker",
      "Pytest"
    ],
    "links": {
      "repo": `${GH}/Personal-AI-Tutor`
    },
    "summary": "Personal AI Tutor turns textbooks, lecture notes and papers into a tutor you can question. Answers come only from retrieved passages, with page-level citations. Everything runs offline on your own machine through Ollama and ChromaDB, so no data leaves your computer and there are no API fees.",
    "highlights": [
      "Context-length guard aborts the model call when retrieved text is too thin, so the tutor says it lacks the information instead of making something up.",
      "Subject paths are resolved to absolute paths and checked against the database root, blocking directory traversal.",
      "Deterministic answers with temperature set to 0, grounded only in the indexed material.",
      "Two interfaces over one core library: a Streamlit chat UI and a FastAPI /ask endpoint that returns the answer plus source file and page.",
      "Recursive PDF ingestion per subject folder, with an overwrite check to avoid duplicate indexes.",
      "Mock-based Pytest suite that runs without a live Ollama or Chroma instance, so it suits CI.",
      "Multi-stage Dockerfile and Docker Compose setup."
    ],
    "sections": [
      {
        "h": "How it works",
        "p": "PDFs are loaded, split recursively into chunks and embedded with nomic-embed-text into a Chroma vector store. A question from the UI or the API runs a similarity search, and the retrieved context goes to qwen3:8b through Ollama. The answer comes back with its sources. Models can be swapped in config, for example to qwen3:14b or llama3."
      }
    ]
  },
  {
    "slug": "blockchain-mempool-monitor",
    "title": "Blockchain Mempool Monitor",
    "full": "Catch phishing before it is mined",
    "tagline": "Scores pending Ethereum transactions for phishing and bans the sender only after an M-of-N multisig agrees.",
    "year": "2026",
    "domain": "Blockchain · Security",
    "stack": [
      "Solidity",
      "Hardhat",
      "Python",
      "FastAPI",
      "web3.py",
      "scikit-learn",
      "React",
      "TypeScript",
      "Docker"
    ],
    "links": {
      "repo": `${GH}/Blockchain-Mempool-Monitor`,
      "live": "https://blockchain.porchezhian.in"
    },
    "stats": [
      [
        "ROC-AUC on unseen scammers",
        "0.982"
      ],
      [
        "Phishing caught, review tier",
        "90%"
      ],
      [
        "Labelled mainnet transactions",
        "37,422"
      ]
    ],
    "summary": "Blockchain Mempool Monitor watches pending Ethereum transactions, scores them for phishing before they are mined and explains why each alert fired. Alerts are written to an on-chain audit log, and a ban only takes effect once enough multisig owners confirm it. A live demo on a private test chain shows an attack go from the mempool to a ban in about 10 seconds.",
    "highlights": [
      "Risk model trained on 4,998 real phishing transactions (PTXPhish, NDSS 2025) and random mainnet traffic: ROC-AUC 0.982 on scammers it never saw.",
      "Two thresholds set from measured false-positive rates: act at about 0.1% (log on-chain and propose a ban), review at about 1% (flag for a human).",
      "Replaced a v1 model trained on synthetic data that scored ROC-AUC 0.41 on real transactions; every rule was re-measured and noisy ones were demoted to signals.",
      "Gradient-boosted trees exported to JSON and scored in pure Python: no pickle and no ML framework at runtime.",
      "Separation of powers: the backend key can record alerts but cannot ban, and its vote is only one of M on the MultiSigWallet.",
      "Grouped cross-validation keeps test scammers out of training, and on-chain context is fetched at the block before each transaction to avoid leakage.",
      "Live dashboard over Server-Sent Events with an attack lab, alert explanations and wallet-based multisig governance."
    ],
    "sections": [
      {
        "h": "How it works",
        "p": "The monitor polls the node's pending transactions and adds cheap on-chain context such as base fee, callee code size and who receives the rights or assets. The inference service returns a risk score, the reasons and the likely suspect, who is not always the signer. Above the act threshold, the alert is recorded in the AlertManager contract and a ban is proposed to the multisig. The ban executes only after M owners confirm it."
      },
      {
        "h": "Deployment",
        "p": "The public demo runs as one container: a Hardhat node with interval mining, the contracts, the inference service and the backend serving the built UI. It boots in about 10 seconds and uses about 170 MB. A production path deploys the contracts to a real network and runs each service behind nginx with strict secret and CORS checks."
      }
    ],
    "images": [
      [
        "/images/projects/blockchain-mempool-monitor-dashboard.webp",
        "Dashboard after all six demo scenarios",
        1600,
        2581
      ],
      [
        "/images/projects/blockchain-mempool-monitor-landing.webp",
        "Landing page",
        1600,
        1000
      ],
      [
        "/images/projects/blockchain-mempool-monitor-attack-lab.webp",
        "Attack lab",
        1152,
        2048
      ],
      [
        "/images/projects/blockchain-mempool-monitor-alert-detail.webp",
        "Alert detail: score breakdown, reasons and suspect",
        1600,
        1000
      ],
      [
        "/images/projects/blockchain-mempool-monitor-mobile-dark.webp",
        "Mobile dark mode",
        780,
        1688
      ]
    ]
  },
  {
    "slug": "leads-api",
    "title": "Lead Management API",
    "full": "Sales leads REST API",
    "tagline": "A FastAPI service for creating leads and moving them through a sales status lifecycle.",
    "year": "2026",
    "domain": "Backend · REST APIs",
    "stack": [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Pydantic",
      "Faker",
      "Pytest"
    ],
    "links": {
      "repo": `${GH}/leads-api-build`
    },
    "summary": "A REST API for managing sales leads, built as a backend internship assessment. It covers creating, listing, updating and deleting leads, with validation and auto-generated docs.",
    "highlights": [
      "Status lifecycle from new to contacted to qualified, ending in converted or lost.",
      "Pydantic validation with clear status codes: 201 on create, 400 for duplicate leads, 404 for missing ones, 422 for invalid input.",
      "Layered code: separate modules for database setup, models, schemas and CRUD logic.",
      "SQLite persistence through SQLAlchemy.",
      "Faker seed script inserts 20 realistic sample leads.",
      "Swagger and ReDoc docs generated automatically; Pytest suite covers the endpoints."
    ],
    "images": [
      [
        "/images/projects/leads-api-create-example.webp",
        "Create Lead Example",
        1600,
        414
      ],
      [
        "/images/projects/leads-api-get-example.webp",
        "Fetch Leads Example",
        1600,
        772
      ],
      [
        "/images/projects/leads-api-update-example.webp",
        "Update Lead Example",
        1600,
        476
      ],
      [
        "/images/projects/leads-api-delete-example.webp",
        "Delete Lead Example",
        1600,
        397
      ],
      [
        "/images/projects/leads-api-test-results.webp",
        "Test Results",
        1435,
        240
      ]
    ]
  },
  {
    "slug": "ai-pokedex",
    "title": "AI Pokédex",
    "full": "Computer vision across 1,000+ classes",
    "tagline": "A real-world Pokédex: point it at an image and it recognises the Pokémon, with stats, types and evolutions.",
    "year": "2026",
    "domain": "Computer vision · Data engineering",
    "stack": [
      "PyTorch",
      "MobileNet",
      "AMP",
      "Web scraping"
    ],
    "links": {},
    "summary": "What started as curiosity became a full ML project: a deep-learning model that recognises Pokémon from images across more than 1,000 classes, joined with metadata for a true Pokédex experience. Work in progress.",
    "highlights": [
      "Large-scale image scraping from several sources, then cleaning, de-duplication and class balancing.",
      "Optimised PyTorch training: MobileNet backbone, mixed precision (AMP) and GPU-aware data loading.",
      "Types, evolutions and stats joined to each prediction."
    ]
  },
  {
    "slug": "couple-goals",
    "title": "Couple Goals",
    "full": "A compatibility quiz for Valentine's Day",
    "tagline": "A psychology-based quiz on love languages, communication style and life goals, vibe-coded in a day.",
    "year": "2026",
    "domain": "Web app · Rapid prototyping",
    "stack": [
      "TypeScript",
      "Vercel"
    ],
    "links": {
      "live": "https://couple-goals-green.vercel.app"
    },
    "summary": "A small Valentine's Day experiment: a couple compatibility quiz that goes past fun questions to love languages, communication and conflict styles, life goals and emotional alignment. Not a replacement for counselling, just a structured conversation starter.",
    "highlights": [
      "1–5 scale assessment with love-language identification and value alignment.",
      "Conflict and communication style indicators with a simple alignment score.",
      "Built fast to practise shipping a micro-product instead of over-engineering it."
    ]
  },
  {
    "slug": "enterprise-ai-execution-layer",
    "title": "Enterprise AI Execution Layer",
    "full": "Phase 0: instrumentation",
    "tagline": "Measure first: a logging and grading harness that must be trustworthy before any routing claim is made.",
    "year": "2026",
    "domain": "LLM systems · Evaluation",
    "stack": [
      "Python",
      "JSONL",
      "YAML",
      "LLM-as-judge"
    ],
    "links": {
      "repo": `${GH}/Enterprise-AI-Execution-Layer`
    },
    "summary": "EAEL is a design for routing enterprise tasks across models and optimising their context. Phase 0 builds the wind tunnel first: a logging and measurement pipeline that later cost and quality claims can rest on. The full routing architecture is deliberately parked until this is in place.",
    "highlights": [
      "A canonical TaskRecord schema and an append-only JSONL logger that computes cost per call from token counts and a price table.",
      "A timed_task() context manager wraps any model call so baseline runs are logged the same way as experiments.",
      "Three grading paths: test-based, rubric and LLM-judge.",
      "An explicit calibrate_llm_judge() step: the LLM judge is not trusted until checked against a human-labelled sample.",
      "Experiment thresholds are pre-registered in a YAML config and locked before any routing code is written.",
      "Logger and cost computation are smoke-tested; known gaps such as placeholder prices are listed openly."
    ],
    "sections": [
      {
        "h": "Why measure first",
        "p": "Routing and context optimisation are easy to oversell. So the plan fixes task counts, grading method and judge-agreement thresholds in advance, then logs real tasks as a baseline to validate the instrumentation itself. Only after that does the rule-based router get written."
      }
    ]
  },
  {
    "slug": "fog-edge-bus-network",
    "title": "Fog & Edge Bus Network",
    "full": "Congestion sensing for city buses",
    "tagline": "Edge nodes on buses, fog stations at stops and a cloud logger behind them.",
    "year": "2026",
    "domain": "Fog computing · IoT",
    "stack": [
      "Arduino",
      "MQTT (Mosquitto)",
      "Python",
      "Docker",
      "SQL"
    ],
    "links": {
      "repo": `${GH}/Fog-and-Edge`
    },
    "summary": "A three-tier architecture for public transport. Bus nodes publish telemetry over MQTT. Fog stations near stops detect choke points, predict congestion and estimate demand locally, and only summaries travel to the cloud logger. Keeping decisions close to the road cuts latency and bandwidth.",
    "highlights": [
      "Three fog modules: a choke detector, a congestion predictor and a demand estimator.",
      "Separate Mosquitto brokers for the fog and cloud tiers.",
      "Cloud logger runs in Docker with an SQL store."
    ]
  },
  {
    "slug": "defence-threat-intelligence",
    "title": "Defence Threat Intelligence",
    "full": "ML on the Global Terrorism Database",
    "tagline": "Anomaly detection, country risk clustering, threat prediction and forecasting in one Streamlit console.",
    "year": "2026",
    "domain": "Applied ML · Geopolitics",
    "stack": [
      "Python",
      "Streamlit",
      "XGBoost",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Plotly",
      "Joblib"
    ],
    "links": {
      "repo": `${GH}/Global-Terrorism-Defence-Dashboard`
    },
    "stats": [
      [
        "Dashboard modules",
        "9"
      ],
      [
        "Preloaded models",
        "4"
      ],
      [
        "Forecast horizon",
        "1–10 years"
      ]
    ],
    "summary": "Built during my Def-Space internship at BSERC: a multi-page Streamlit dashboard on the Global Terrorism Database for threat analysis. It maps incidents worldwide, profiles countries by risk, predicts threat levels and forecasts trends, with four pre-trained models behind it.",
    "highlights": [
      "XGBoost classifier predicts threat intensity as Low, Medium, High or Critical, with a monitoring page comparing predictions against historical classes.",
      "K-Means clusters countries into four risk tiers shown on each country profile.",
      "Isolation Forest flags anomalous, high-impact incidents.",
      "Second-degree polynomial forecaster projects yearly incident counts 1 to 10 years ahead.",
      "Auto-generated intelligence report covering high-casualty regions, main attack methods, trend direction and anomaly ratio.",
      "Interactive Plotly world map sized and coloured by casualties, plus a filterable data explorer with CSV export."
    ]
  }
];

// ── RESEARCH ─────────────────────────────────────────────────
// Peer-reviewed publications. `me` marks your name in the author list.
const DOI = "https://doi.org/";
export const research = [
  {
    slug: "vehicle-occupancy-patent",
    title: "Vehicle Occupancy Detection",
    full: "A System and Method Detecting Vehicle Occupancy in Parking Premises",
    tagline: "A published patent application for detecting which vehicle is occupied in a parking premises.",
    type: "Patent application",
    venue: "Indian Patent Office",
    venueShort: "Indian Patent",
    published: "4 Sep 2026",
    year: "2026",
    authors: ["Porchezhian R", "Subhrojyoti Sen", "Praveen A"],
    authorsLabel: "Team",
    me: "Porchezhian R",
    domain: "Smart parking · Embedded systems · IoT security",
    links: { repo: `${GH}/Smart-License-Plate` },
    stack: ["ESP32", "Arduino", "Ultrasonic sensing", "Flask", "HTMX", "Cryptography"],
    facts: [
      ["Application no.", "202641102953"],
      ["Filed", "26 Aug 2026"],
      ["Status", "Under examination"],
      ["Applicant", "VIT Chennai"],
      ["Guides", "Dr. Kirankumar Manivannan, Dr. Reena Roy"],
    ],
    summary:
      "Filed on behalf of Vellore Institute of Technology, Chennai, this invention detects which vehicle occupies a space in a parking premises and authenticates its identity, for smarter parking infrastructure and intelligent mobility. Each vehicle carries an ESP32 unit instead of relying only on a printed plate; a ground station senses the vehicle and the two exchange identity data, which a server stores encrypted. The application was published by the Indian Patent Office on 4 September 2026 and is under examination.",
    highlights: [
      "I designed the full system architecture across both hardware modules, the ground station and the vehicle unit, and wrote the code for both.",
      "ESP32 firmware for the vehicle unit and the ground sensor, with ultrasonic presence detection.",
      "Flask server with HTMX views for vehicle registration, logs and controlled decryption.",
      "Encryption so identity data in transit and at rest can't be read without a key.",
      "Filed with teammates Subhrojyoti Sen and Praveen A, guided by Dr. Kirankumar Manivannan and Dr. Reena Roy.",
    ],
    sections: [
      { h: "Source", p: "The working prototype started as the Smart License Plate project; its firmware and server code are on GitHub." },
    ],
  },
  {
    slug: "hbre-normal-map-steganography",
    title: "Half-Bin Relabeling Embedding",
    full: "Steganography in procedurally generated normal maps via angular half-bin relabeling embedding",
    tagline: "Hiding encrypted audio inside synthetic 3D textures while staying nearly invisible to ML detectors.",
    type: "Journal article",
    venue: "Scientific Reports",
    venueShort: "Scientific Reports",
    published: "7 Sep 2026",
    year: "2026",
    authors: ["Porchezhian R", "Naman Jain", "L. Mary Shamala"],
    me: "Porchezhian R",
    domain: "Steganography · Graphics · Security",
    links: { paper: `${DOI}10.1038/s41598-026-69716-8` },
    facts: [["Journal", "Nature Portfolio"], ["Guide", "Dr. L. Mary Shamala"]],
    doi: "10.1038/s41598-026-69716-8",
    stats: [["ML detection AUC (RF)", "0.106"], ["Capacity, 512² map", "≈22 KB"]],
    summary:
      "HBRE hides data in the angular phase of tangent-space normal maps generated from tileable fBm Perlin noise. Because the carrier is synthetic, the encoder controls its statistics completely and there is no cover-source bias from real photographs. Each eligible pixel carries one bit by changing only which angular half-bin it falls in, keeping its offset inside that half, so the distribution stays almost identical to an untouched carrier.",
    highlights: [
      "Formalised with a bit-stability proposition and compared against QIM and Angle QIM.",
      "Payloads protected with AES-256-GCM, PBKDF2-SHA256 key derivation and Reed-Solomon error correction.",
      "Per-pixel adaptive safety margins guarantee bit-perfect survival through BC5 texture compression.",
      "Machine-learning detection drops to 0.270 ± 0.089 AUC under gradient-boosted classifiers and 0.106 ± 0.033 under Random Forest, and stays below 0.18 against all domain-agnostic detectors.",
      "Across 165 automated tests: PSNR 39.4 dB at full capacity (about 22 KB on a 512 × 512 carrier), 1.000 bits per eligible pixel, and bit-perfect recovery for all nine audio formats tested.",
    ],
  },
  {
    slug: "acmo-nosql-cost-modeling",
    title: "ACMO",
    full: "An Adaptive Cost Modeling and Optimization Framework for Schema-Heterogeneous NoSQL Document Databases",
    tagline: "Estimating MongoDB query cost from document structure alone, with no execution traces and no running database.",
    type: "Journal article",
    venue: "IEEE Access, vol. 14, pp. 162489–162508",
    venueShort: "IEEE Access",
    published: "Jan 2026",
    year: "2026",
    authors: ["Porchezhian Ramkumar", "Roshini Pininti", "A. Sudha", "Suganeshwari Gopalswamy"],
    me: "Porchezhian Ramkumar",
    domain: "Databases · Query optimisation · ML",
    links: { paper: `${DOI}10.1109/ACCESS.2026.3743962` },
    facts: [["Guide", "Dr. G. Suganeshwari"], ["License", "Open access, CC BY 4.0"]],
    doi: "10.1109/ACCESS.2026.3743962",
    stats: [["Mean MAE", "3,282 ms"], ["Training time", "< 2.7 s"]],
    summary:
      "Query cost estimation in schema-heterogeneous document databases is still an open problem: collections with zero structural entropy make classic entropy-based signals useless, and type drift breaks the assumptions of fixed-schema learned models. ACMO estimates query cost on MongoDB-style collections from document structure and field-level statistics only, so it works before a database is even running.",
    highlights: [
      "Evaluated against seven baselines (four document-domain models, three learned ensembles) on five real MongoDB Atlas collections of 5,000 to 50,000 documents: nested, flat, schema-drift and mixed.",
      "Lowest mean MAE of all methods (3,282 ms), ahead of CatBoost (3,491 ms); structural and analytical baselines trail by an order of magnitude.",
      "Paired significance tests: decisively better than the weaker baselines, and as accurate as the gradient-boosted models at a fraction of their complexity.",
      "Cost ordering validated against live, indexed MongoDB execution, with significant rank correlation on four of five collections and a root-cause analysis of the fifth.",
      "Trains in under 2.7 seconds without database connectivity, which suits cold-start and post-migration scenarios.",
    ],
  },
  {
    slug: "normal-maps-steganographic-carriers",
    title: "Normal Maps as Steganographic Carriers",
    full: "Viability of Procedurally Generated Normal Maps as Steganographic Carriers",
    tagline: "The groundwork study: can a procedural 3D texture safely carry a hidden payload at all?",
    type: "Conference paper",
    venue: "IEEE I5CPS 2026, International Conference on Computing, Communication, Control and Cyber-Physical Systems, pp. 1–5",
    venueShort: "IEEE I5CPS",
    published: "26 Feb 2026",
    year: "2026",
    authors: ["Porchezhian R", "G. Devasena"],
    me: "Porchezhian R",
    domain: "Steganography · Graphics · Security",
    links: { paper: `${DOI}10.1109/I5CPS67958.2026.11452339` },
    facts: [["Presented", "26–27 Feb 2026"], ["Hosted by", "NIT Puducherry, Karaikal"], ["Guide", "Dr. G. Devasena, IIIT Trichy"]],
    certs: ["i5cps-2026-paper-presentation"],
    doi: "10.1109/I5CPS67958.2026.11452339",
    stats: [["Entropy change", "+2.5%"], ["SSIM", "≈0.9998"]],
    summary:
      "Normal maps are meaningful graphics assets whose channel statistics differ sharply from photographs and plain noise, which makes them a new and practical class of carrier. This paper tests whether they work for image steganography, and whether embedding that respects their structure beats naive least-significant-bit substitution.",
    highlights: [
      "Reproducible prototype: AES-256-GCM encryption with PBKDF2 keys and deterministic normal maps from seeded Perlin/FBM parameters.",
      "Two strategies compared: naive 2-LSB at 6 bits/pixel, and NM-Aware, which embeds only in the R and G channels at 4 bits/pixel to preserve the blue-channel bias.",
      "100 carriers (20 seeds × 5 configurations): 100% lossless recovery, PSNR ≈ 46 dB, SSIM ≈ 0.9998.",
      "Domain-aware embedding cut the Shannon entropy change from +20.2% to +2.5%, an 8× improvement.",
      "Baseline ML detectors reach AUC 1.0 for all spatial 2-LSB methods, which motivated the adaptive embedding later developed in HBRE.",
    ],
  },
];

// ── EXPERIENCE ───────────────────────────────────────────────
// `kind` is shown as the label (Internship, Freelance, Competition,
// Leadership, Education…). Entries with `placeholder: true` are hidden.
export const experience = [
  {
    slug: "adsmash",
    kind: "Internship",
    title: "GTM Engineer Intern",
    org: "AdSmash AI (Smash Labs Pvt. Ltd.)",
    period: "29 Sep 2026 – Dec 2026",
    location: "Bengaluru (remote)",
    tagline: "Rebuilt the website, shipped an AWS content pipeline that's becoming its own SaaS product, and launched AI features in days.",
    stack: ["AWS", "ETLT pipelines", "TypeScript", "AI content generation", "SEO strategy", "Automation"],
    links: { letter: "/docs/adsmash-internship-feedback.pdf" },
    summary:
      "Joined Smash Labs, the company behind AdSmash, to work on the engineering side of go-to-market: treating customer acquisition as a technical and data problem, with APIs, automation, data pipelines, experiments and AI-assisted workflows. In practice that meant researching and shaping product ideas for the content engine, putting together the SEO strategy, and improving the pipeline that turns stories into published content. I owned projects end to end, from research to shipped work.",
    stats: [["Blog build time", "< 20 min"], ["Prompt library, idea to prod", "2 days"]],
    highlights: [
      "Rebuilt the company website and created a procedural blog pipeline in my first week; blog builds run in under 20 minutes.",
      "Orchestrated an ETLT pipeline on AWS that automates end-to-end content creation from trending industry news, with zero downtime since its first-week stabilisation. It is now being developed into a standalone B2B SaaS product.",
      "Launched an AI prompt library with authenticated CRUD in two days, from idea to production.",
      "Shipped an in-app feature for recreating trending internet content with AI, with media hosted on AWS.",
      "Researched product ideas for the content engine and wrote the SEO strategy the team now works from.",
    ],
    testimonial: {
      quote:
        "You took projects from start to finish without needing much handholding. Honestly, it often felt like working with someone far more experienced than an intern.",
      more: [
        ["Research and strategy", "The content engine product ideas and the SEO strategy you put together were well thought through, and they gave us a clear direction to work from."],
        ["Self-driven improvement", "You kept making the content pipeline better on your own, without me having to prompt you. That kind of initiative is rare, and it showed in the results."],
        ["Thinking beyond the task", "You thought about the whole picture and the impact your work would have, which is exactly the mindset that makes someone great to build with."],
      ],
      by: "Arush Sharma",
      role: "CTO, AdSmash AI",
    },
  },
  {
    slug: "bserc",
    kind: "Internship",
    title: "Def-Space Tech Intern",
    org: "Bharat Space Education Research Centre (BSERC)",
    period: "19 Jun – 30 Jul 2026",
    location: "Online",
    tagline: "The Def-Space Summer Internship 2026: AI, cybersecurity, drones, robotics and rocket design for space and defence.",
    stack: ["Generative AI", "Machine learning", "Threat analysis", "Streamlit", "Cybersecurity & forensics", "UAVs"],
    facts: [["Programme", "120 hours"], ["Certificate no.", "BSERC-DSI-2026-0218"]],
    links: { project: "/projects/defence-threat-intelligence" },
    certs: ["bserc-def-space-internship"],
    summary:
      "Selected for and completed the Def-Space Summer Internship 2026 at BSERC, building generative AI and machine-learning skills across defence and aerospace technology domains. The programme is deliberately multidisciplinary, because modern aerospace and defence systems combine AI, software, electronics, mechanical systems, robotics, communications and cybersecurity.",
    highlights: [
      "Shipped a 9-module AI threat intelligence dashboard in Streamlit on the Global Terrorism Database: a Random Forest threat-level classifier, K-Means country-risk clustering into four tiers, and Isolation Forest anomaly detection.",      "Generative AI, and AI-based military intelligence and threat analysis.",
      "Cybersecurity and digital forensics for space, defence, UAV and AI ecosystems.",
      "Advanced drone technology, aircraft and rocketry design, robotics, and EV charging infrastructure.",
    ],
  },
  {
    slug: "nasa-herc",
    kind: "Competition",
    title: "6th place globally, NASA HERC 2026",
    org: "Team MOVIS · NASA Human Exploration Rover Challenge",
    period: "Apr 2026",
    location: "Marshall Space Flight Center, Huntsville, USA",
    tagline: "Team MOVIS represented India at NASA's Human Exploration Rover Challenge and placed sixth in the world.",
    stack: ["Rover engineering", "Design & testing", "Social media"],
    stats: [["Global rank", "6th"], ["First excursion", "7:20"]],
    facts: [["My role", "Social Media Lead"], ["Event", "8–12 Apr 2026"]],
    certs: ["nasa-herc-2026-participation"],
    summary:
      "Over nine months, Team MOVIS designed and built an RC-powered exploration rover that crosses difficult terrain and performs mission tasks simulating lunar and Martian exploration. At NASA HERC 2026 at the Marshall Space Flight Center in Huntsville, the team placed sixth worldwide, competing against leading institutions from around the globe. I was the team's Social Media Lead.",
    highlights: [
      "Ranked 6th globally, representing India and VIT Chennai.",
      "Completed the first excursion in 7 minutes 20 seconds, the fastest recorded time.",
      "Nine months of design, fabrication and testing, led by team captain Mithunvel K.L.",
    ],
  },
  {
    slug: "rashmi-tours",
    kind: "Internship",
    title: "Web Development Intern",
    org: "Rashmi Tours & Travels",
    period: "15 Jun – 15 Jul 2026",
    location: "Trichy, India",
    tagline: "Brought an established MSME online: website, SEO, Google Workspace and leaner day-to-day workflows.",
    stack: ["Web development", "SEO", "Google Search Console", "Google Workspace", "Process design"],
    links: { live: "https://www.rashmitours.in" },
    certs: ["rashmi-tours-internship"],
    summary:
      "Instead of another technical side project, I wanted to see how technology could improve a business that already works. The question wasn't how to build something, but what this business actually needs and how technology can make its existing operations better.",
    highlights: [
      "Built and tested pages and a contact-form feature for the live site, rashmitours.in, fixing issues found before deployment.",
      "On-page SEO (titles, meta descriptions, robots.txt, sitemap) and Google Search Console set-up with verified ownership and indexing.",
      "Configured five domain-based business email addresses with communication templates, plus Google Workspace for the team.",
      "Prepared branding materials and technical documentation.",
      "Mapped existing processes and streamlined workflows to cut manual effort.",
      "Connected the digital workflow so information is managed consistently across the business.",
    ],
  },
  {
    slug: "leadership",
    kind: "Leadership",
    title: "Student coordinator & community",
    org: "VIT Chennai · AI Club · V-NEST",
    period: "2025 – 2026",
    location: "Chennai, India",
    tagline: "Running hackathons, workshops and outreach: from 246-person hackathons to IoT sessions for school students.",
    stack: ["Event management", "Public speaking", "Teaching"],
    stats: [["E-Codeathon participants", "246"], ["Agentic 101 turnout", "150+"]],
    summary:
      "Alongside coursework and research I organise and teach. These are the events I've coordinated, hosted or taught at.",
    highlights: [
      "E-Codeathon 2026 (26–27 Feb): student coordinator with Monish Raja V for a 24-hour, SDG-focused hardware and software hackathon with about 246 students from several colleges; directed technical operations and led a 25-member volunteer team.",
      "Agentic 101, AI Club VIT Chennai: anchored and volunteered at a session on agentic AI and n8n automation with 150+ participants.",
      "Atal Tinkering Lab boot camp (V-NEST): taught an IoT awareness and training session at Jai Gopal Garodia Govt. Higher Secondary School, Manali, with Sushil Thrambakesh R.",
      "Entrepreneurship & Innovation as Career Opportunities: coordinated the workshop by Dr. Rajesh Sivaprasam.",
    ],
  },
  {
    slug: "vit-chennai",
    kind: "Education",
    title: "B.Tech, Computer Science & Engineering",
    org: "VIT Chennai",
    period: "2023 – 2027",
    location: "Chennai, India",
    tagline: "Final-year CSE student, with three peer-reviewed papers and a published patent along the way.",
    stack: [],
    stats: [["CGPA", "8.69"], ["Winter 2025–26 GPA", "9.31"]],
    facts: [["Degree", "B.Tech CSE (Core)"], ["School", "Sri Vignesh Vidyalaya, Trichy (2023), 85.2%"]],
    summary:
      "Studying computer science at Vellore Institute of Technology, Chennai. Coursework and projects span operating systems, embedded systems, fog and edge computing, machine learning and full-stack development. My last major academic semester, with 20+ credits, ended with a 9.31 GPA.",
    highlights: [
      "Three peer-reviewed papers as an undergraduate, in Scientific Reports, IEEE Access and IEEE I5CPS.",
      "Published patent application, filed through VIT Chennai.",
      "Built VITC FFCS Sniper and NutriMess for problems fellow students face every semester.",
    ],
  },
];
