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
    ["2026-06", "Video-to-3D-AI"], ["2026-06", "Advanced-Web-Filter"], ["2026-06", "RTOS-Emulation"],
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
  { kind: "Internship", date: "Dec 2026", ref: "experience/adsmash", headline: "AdSmash internship, wrapped", label: "AdSmash", note: "Wrapped up GTM engineering at AdSmash: research, SEO strategy and the AI content pipeline." },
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
    slug: "aros",
    title: "AROS",
    full: "Autonomous Research Orchestrator System",
    tagline: "An agentic research platform that turns one topic into a dossier of papers, patents, code and trends.",
    year: "2026",
    domain: "AI agents · Research tooling",
    featured: true,
    stack: ["Python 3.12", "FastAPI", "React 19", "Qdrant", "Neo4j", "PostgreSQL", "n8n", "Qwen"],
    links: { repo: `${GH}/aros` },
    summary:
      "AROS automates the slow part of starting research: literature discovery, patent analysis, open-source code indexing and trend synthesis. It coordinates reasoning agents across relational, vector and graph databases and compiles the result into a research dossier with novelty assessments, publication routes and patent plans.",
    highlights: [
      "Searches PatentsView, Lens.org, USPTO and Europe PMC with automatic fallbacks between providers.",
      "Expands one query into 20 to 50 variations with an LLM (Qwen), with a rule-based fallback when the model is unavailable.",
      "Verifies patent relevance in batches with strict scoring so edge cases are filtered out.",
      "Builds a Neo4j knowledge graph of entities and ranks them by degree centrality.",
      "Indexes research chunks in Qdrant for semantic search and document Q&A (RAG).",
      "n8n orchestrates the scrape → store → synthesise pipeline behind a FastAPI backend.",
    ],
    sections: [
      {
        h: "How a run works",
        p: "The React workspace posts a topic to FastAPI, which triggers an n8n workflow. n8n scrapes the paper and patent APIs, writes records to PostgreSQL, embeds chunks into Qdrant and links entities in Neo4j. The LLM layer then reads across all three stores to write the dossier.",
      },
    ],
    images: [
      [`/images/projects/aros-dashboard.webp`, "Active research workspace with live resources collected", 1600, 723],
      [`/images/projects/aros-dossier.webp`, "Generated dossier report", 652, 840],
    ],
  },
  {
    slug: "tudari",
    title: "Tudari",
    full: "AI study companion",
    tagline: "A local-first productivity app for students: notes, sketching, Kanban, streaks and AI-made quizzes.",
    year: "2026",
    domain: "Full-stack · Offline-first",
    featured: true,
    stack: ["React", "TypeScript", "Vite", "Supabase", "IndexedDB", "Deno Edge Functions"],
    links: { live: "https://tudari.porchezhian.in", repo: `${GH}/Tudari` },
    summary:
      "Tudari puts the tools a student juggles into one workspace: rich-text notes with a side-by-side sketch canvas, Kanban boards tied to projects, study-session logs with streaks and badges, and an AI companion that summarises notes and generates multiple-choice quizzes.",
    highlights: [
      "Offline-first sync: a wrapper around the Supabase client serves reads from IndexedDB when offline and queues writes until the device is back online.",
      "AI summaries and MCQ generation run in serverless Deno Edge Functions, so no API keys live in the browser.",
      "Canvas editor with brush, highlighter, eraser and geometric tools beside the text editor.",
      "Productivity analytics compute daily intensity metrics, streaks and badges from session logs.",
      "On reconnect, the sync engine replays a queued-operations log against Supabase Postgres.",
      "Deployed on Vercel at tudari.porchezhian.in with an automated Vitest suite.",
    ],
    images: [
      [`/images/projects/tudari-home.webp`, "Home dashboard", 1600, 723],
      [`/images/projects/tudari-editor.webp`, "Canvas note editor", 882, 868],
    ],
  },
  {
    slug: "lpg-catering-intelligence",
    title: "LPG Catering Intelligence",
    full: "Predict · Optimise · Forecast",
    tagline: "ML plus operations research so caterers never run out of gas mid-event and dealers see the peak coming.",
    year: "2026",
    domain: "Machine learning · Operations research",
    featured: true,
    stack: ["Python", "FastAPI", "scikit-learn", "SciPy HiGHS", "Docker"],
    links: { repo: `${GH}/LPG-Optimized` },
    stats: [["R²", "0.9972"], ["Peak flattening", "up to 28%"]],
    summary:
      "Large caterers in India work on thin margins: running out of LPG mid-event stops the kitchen, and over-ordering ties up cash in idle cylinders. Dealers, meanwhile, get hit by hundreds of last-minute orders in wedding season. This system attacks both sides with a three-layer framework.",
    highlights: [
      "Predict: a Gradient Boosting regressor (R² 0.9972) blended with a physics-based floor so out-of-distribution events can't produce absurd estimates.",
      "Optimise: per-caterer safety buffers based on experience, stock-out risk flags and exact order dates; cylinders allocated under budget constraints with SciPy's HiGHS LP solver.",
      "Forecast: individual orders roll up into regional demand curves; low-risk bookings shift one or two days earlier, flattening dealer peaks by up to 28%.",
      "Dark-theme operations dashboard and a single CLI that runs the whole pipeline.",
    ],
    sections: [
      {
        h: "Why I built it",
        p: "When the Israel–Iran conflict disrupted LPG supply, even our hostel mess felt it. That made me look at the bigger version of the problem: caterers across India have no reliable way to predict how much gas an event will burn, so they either run out mid-service or lock up cash in idle cylinders.",
      },
    ],
  },
  {
    slug: "last-mile-delivery-tracker",
    title: "Last-Mile Delivery Tracker",
    full: "Delivery management platform",
    tagline: "Orders, zones, rate cards, agent assignment and an emailed tracking timeline, end to end.",
    year: "2026",
    domain: "Full-stack · Logistics",
    featured: true,
    stack: ["Node.js", "Express", "TypeScript", "Prisma", "React", "Vite", "SQLite / Postgres", "JWT"],
    links: { live: "https://last-mile.porchezhian.in", repo: `${GH}/last-mile-delivery-tracker` },
    summary:
      "A three-sided delivery platform. Customers place orders with an auto-calculated charge, admins configure zones and rate cards and assign agents manually or automatically, agents update status from their dashboard, and customers get an email at every step with a full tracking timeline and a reschedule flow for failed deliveries.",
    highlights: [
      "Service layer split into a rate engine, zone service, assignment service, order-status state machine and notification service.",
      "JWT auth with role guards for customers, agents and admins.",
      "SQLite by default for zero-config setup; the Prisma schema is Postgres-ready for production.",
      "Ships with a system-design write-up and seed data for every role.",
    ],
  },
  {
    slug: "nutrimess",
    title: "NutriMess",
    full: "Hostel mess, digitised",
    tagline: "Menus, nutrition, allergens, night-mess pre-orders and feedback analytics for a college hostel.",
    year: "2026",
    domain: "Full-stack · Mobile-first",
    featured: true,
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Supabase", "Postgres RLS", "SheetJS"],
    links: { live: "https://nutrimess.vercel.app", repo: `${GH}/nutrimess` },
    summary:
      "Built with Team Titans at Solvathon '26, a hostel hackathon about improving life in hostels. NutriMess gives students the week's menu scoped to their block and caterer, with calories, macros, ingredients and allergen labels on every dish. Night-mess meals can be pre-ordered with a token and a live status tracker, and caterers and admins get dashboards on satisfaction and waste.",
    sections: [
      {
        h: "Team",
        p: "Built with Thejeesh G, Ramya Nakshathra, Sushil Thrambakesh R and Shruti S. The team repository lives on Shruti's GitHub (shhruti-me/nutrimess).",
      },
    ],
    highlights: [
      "Order status pushed to students in under 500 ms through Postgres change listeners over WebSockets.",
      "Dietary profiles (Veg, Non-Veg, Vegan, Jain) and allergen cross-matching that block conflicting orders.",
      "Caterers upload a weekly Excel sheet and the whole schedule is ingested in seconds with SheetJS.",
      "Row Level Security policies separate what students, caterers and admins can read and write.",
      "Recharts analytics, and tests in Vitest and Playwright across 76 commits.",
    ],
  },
  {
    slug: "rtos-emulator",
    title: "RTOS Emulator",
    full: "A real-time kernel, simulated in C",
    tagline: "Scheduling, synchronisation, deadlock recovery and fault detection with a live terminal dashboard.",
    year: "2026",
    domain: "Systems · C",
    featured: true,
    stack: ["C99 / C11", "Make", "ANSI terminal UI", "Python test harness"],
    links: { repo: `${GH}/RTOS-Emulation` },
    stats: [["Schedulers", "6"], ["Event tracer", "2,048"]],
    summary:
      "A portable, deterministic emulator of a real-time operating system kernel, built to understand how real-time embedded systems schedule and synchronise work. Scheduling, synchronisation, memory management, deadlock handling and runtime tracing live in one self-contained system with a multi-panel, colour-coded ANSI dashboard that runs on Windows, Linux and macOS.",
    highlights: [
      "Six CPU scheduling algorithms, including Earliest Deadline First, to compare behaviour under different real-time constraints.",
      "Deadlock detection with a Resource Allocation Graph, plus Banker's Algorithm for safe-state analysis; a deadlock-injection mode shows recovery live.",
      "Priority Inheritance and Priority Ceiling protocols on mutexes to prevent priority inversion.",
      "A custom heap allocator for dynamic tasks and resources.",
      "A 2,048-event runtime tracer feeding the live terminal UI: task switches, mutex activity and system events.",
    ],
    images: [
      [`/images/projects/rtos-edf.webp`, "EDF scheduling on the terminal dashboard", 912, 665],
      [`/images/projects/rtos-deadlock.webp`, "Deadlock injection and recovery", 918, 675],
    ],
  },
  {
    slug: "advanced-web-filter",
    title: "Advanced Web Filter",
    full: "Three-level content filter",
    tagline: "A Chrome extension backed by a local ML server that filters at the domain, page and paragraph level.",
    year: "2026",
    domain: "Browser extension · ML",
    stack: ["Chrome MV3", "JavaScript", "Flask", "scikit-learn"],
    links: { repo: `${GH}/Advanced-Web-Filter` },
    summary:
      "A plug-and-play extension that blocks adult and suspicious content in real time while keeping page layouts intact. Rules handle the obvious cases instantly and CPU-friendly classifiers handle the ambiguous ones.",
    highlights: [
      "Level 1, domain: editable allow and block lists plus hostname heuristics.",
      "Level 2, page: URL keywords checked at document_start, then a logistic-regression intent classifier on path and title.",
      "Level 3, element: declarativeNetRequest blocks ad and tracker networks; leaf paragraphs are blurred, not deleted, so the page doesn't break.",
    ],
  },
  {
    slug: "ffcs-sniper",
    title: "VITC FFCS Sniper",
    full: "Course-slot sniper for VIT Chennai",
    tagline: "Grabs a seat in your preferred class the moment someone drops it.",
    year: "2025",
    domain: "Automation · Desktop app",
    stack: ["Python", "Tkinter", "requests", "BeautifulSoup", "PyInstaller"],
    links: { repo: `${GH}/VITC-FFCS-Sniper` },
    summary:
      "I woke up one morning thinking about how my classmates stay up refreshing VTOP for a seat during FFCS and add/drop. By that night the app was built. It logs in to VTOP, lists every slot, venue, faculty and seat count, then polls the slot you want and registers or swaps the instant a seat opens, even for slots that are full or hidden.",
    highlights: [
      "Handles both the login captcha and VTOP's secondary progress captcha.",
      "Registration mode and modify mode, each with its own sniping loop.",
      "Multithreaded: network work runs in background threads while the UI and live log stay responsive.",
      "Passwords are never stored; each run uses an isolated session.",
    ],
  },
  {
    slug: "infinite-pot",
    title: "Infinite Pot",
    full: "A life-sim prototype",
    tagline: "You own one magic pot that cooks unlimited food. Build a business to build a life.",
    year: "2026",
    domain: "Game design · Simulation",
    stack: ["Python 3.12", "Web build"],
    links: { live: "https://infinite-pot-lemon.vercel.app", repo: `${GH}/infinite-pot` },
    summary:
      "An original simulation game where food is never the problem. The challenge is turning an impossible advantage into a business and a life: a roadside cart, then a shop, then a restaurant with staff, a partner, a house and finally a competitor who threatens all of it.",
    highlights: [
      "Every upgrade trades one problem for a bigger one: more customers, more cost, more expectations.",
      "Modular game systems built for balancing and progression before any art.",
    ],
  },
  {
    slug: "stream-nest",
    title: "Stream Nest",
    full: "Self-hosted streaming",
    tagline: "A Go streaming server with a peer-to-peer prototype and a React client.",
    year: "2026",
    domain: "Networking · Go",
    stack: ["Go", "P2P", "React", "Vite"],
    links: { repo: `${GH}/Stream-Nest` },
    summary:
      "An experiment in streaming media from your own machine. The Go server handles the media side, a separate P2P spike explores direct peer connections with persistent node identities, and a React client plays it back.",
    highlights: ["Go server and P2P spike kept separate so the networking layer can be tested on its own."],
  },
  {
    slug: "video-to-3d",
    title: "Video to 3D",
    full: "Motion capture from a plain video",
    tagline: "Turns an ordinary video of a person into a 3D skeleton animation.",
    year: "2026",
    domain: "Computer vision · 3D",
    stack: ["Python", "Pose estimation", "Blender"],
    links: { repo: `${GH}/Video-to-3D-AI` },
    summary:
      "Extracts body pose from each frame of a video and drives a rigged 3D skeleton in Blender with it, giving rough motion capture without a suit or a studio.",
    highlights: ["Python pose pipeline feeding a Blender script that keys the skeleton frame by frame."],
  },
  {
    slug: "food-detective",
    title: "Food Detective",
    full: "A food-safety classifier for kids",
    tagline: "Scan a packaged-food label and see which ingredients are safe, which need caution and which to avoid.",
    year: "2026",
    domain: "OCR · Health · EdTech",
    stack: ["Python", "Tesseract OCR", "OpenFoodFacts", "OpenFDA", "Wikidata", "SQLite"],
    links: { repo: `${GH}/Food-Detective` },
    summary:
      "Ingredient labels are hard to read even for adults: scientific names, additives, preservatives. Food Detective is a desktop app that helps children aged 6 to 12 and their parents understand what is actually in packaged food, built entirely on free and public data.",
    highlights: [
      "Snap or upload a label; Tesseract OCR pulls the ingredient list out of tiny print.",
      "Each ingredient is looked up across OpenFoodFacts, OpenFDA, Wikipedia and Wikidata.",
      "Results stream in live, sorted into Safe, Use with caution and Avoid.",
      "Ingredient data is cached in SQLite for 90 days, so repeat scans are almost instant.",
    ],
  },
  {
    slug: "personal-ai-tutor",
    title: "Personal AI Tutor",
    full: "A tutor grounded in your material",
    tagline: "A local-first RAG tutor that turns your own textbooks into an assistant that cites its sources.",
    year: "2026",
    domain: "LLM · RAG · Offline AI",
    stack: ["Python", "Ollama (Qwen 3)", "LangChain", "ChromaDB", "Streamlit", "FastAPI", "Docker"],
    links: { repo: `${GH}/Personal-AI-Tutor` },
    summary:
      "Build a knowledge base per subject from your own PDFs and study material, then ask questions and get answers grounded in it, with source references. Everything runs on open-source models on your own machine, so it works offline and nothing leaves your laptop.",
    highlights: [
      "Local LLMs through Ollama (Qwen 3); LangChain and ChromaDB handle retrieval.",
      "Semantic search across 1,900+ textbook pages, indexed into 6,000+ chunks with page-level citations.",
      "Two safeguards: OWASP-style path validation and context-length hallucination guards.",
      "Containerised with Docker Compose and tested with a Pytest suite in GitHub Actions CI.",
      "PDF ingestion, vector search, subject selection and contextual Q&A in a Streamlit interface.",
      "Next up: lesson generation, quizzes, answer evaluation and personalised learning paths.",
    ],
  },
  {
    slug: "blockchain-mempool-monitor",
    title: "Mempool Monitor",
    full: "Stop it before it's on-chain",
    tagline: "Flags suspicious blockchain transactions while they're still in the mempool.",
    year: "2026",
    domain: "Blockchain · Security",
    stack: ["Solidity", "Hardhat", "Python", "Next.js"],
    links: { repo: `${GH}/Blockchain-Mempool-Monitor` },
    summary:
      "Watches pending transactions, runs them through an inference service and raises alerts before they're mined. On-chain, an AlertManager contract records alerts and a multi-signature wallet holds funds behind approvals.",
    highlights: ["Two Solidity contracts (AlertManager, MultiSigWallet), a Python backend and a separate inference service."],
  },
  {
    slug: "leads-api",
    title: "Leads API",
    full: "Sales leads REST API",
    tagline: "A small, clean FastAPI service for creating and tracking sales leads.",
    year: "2026",
    domain: "Backend",
    stack: ["FastAPI", "SQLAlchemy", "SQLite"],
    links: { repo: `${GH}/leads-api-build` },
    summary:
      "Lead creation, retrieval and status management with validation, a layered architecture and auto-generated API docs.",
    highlights: [],
  },
  {
    slug: "ai-pokedex",
    title: "AI Pokédex",
    full: "Computer vision across 1,000+ classes",
    tagline: "A real-world Pokédex: point it at an image and it recognises the Pokémon, with stats, types and evolutions.",
    year: "2026",
    domain: "Computer vision · Data engineering",
    stack: ["PyTorch", "MobileNet", "AMP", "Web scraping"],
    links: {},
    summary:
      "What started as curiosity became a full ML project: a deep-learning model that recognises Pokémon from images across more than 1,000 classes, joined with metadata for a true Pokédex experience. Work in progress.",
    highlights: [
      "Large-scale image scraping from several sources, then cleaning, de-duplication and class balancing.",
      "Optimised PyTorch training: MobileNet backbone, mixed precision (AMP) and GPU-aware data loading.",
      "Types, evolutions and stats joined to each prediction.",
    ],
  },
  {
    slug: "couple-goals",
    title: "Couple Goals",
    full: "A compatibility quiz for Valentine's Day",
    tagline: "A psychology-based quiz on love languages, communication style and life goals, vibe-coded in a day.",
    year: "2026",
    domain: "Web app · Rapid prototyping",
    stack: ["TypeScript", "Vercel"],
    links: { live: "https://couple-goals-green.vercel.app" },
    summary:
      "A small Valentine's Day experiment: a couple compatibility quiz that goes past fun questions to love languages, communication and conflict styles, life goals and emotional alignment. Not a replacement for counselling, just a structured conversation starter.",
    highlights: [
      "1–5 scale assessment with love-language identification and value alignment.",
      "Conflict and communication style indicators with a simple alignment score.",
      "Built fast to practise shipping a micro-product instead of over-engineering it.",
    ],
  },
  {
    slug: "enterprise-ai-execution-layer",
    title: "Enterprise AI Execution Layer",
    full: "Phase 0: instrumentation",
    tagline: "Measure first: a pre-registered benchmark harness before any routing claim is allowed.",
    year: "2026",
    domain: "LLM systems · Evaluation",
    stack: ["Python", "JSONL logging", "LLM-as-judge", "pytest"],
    links: { repo: `${GH}/Enterprise-AI-Execution-Layer` },
    summary:
      "EAEL is a design for routing enterprise tasks across models and optimising their context. Before building it, Phase 0 builds the wind tunnel: a logging and measurement pipeline trustworthy enough that later claims about cost and quality can be believed.",
    highlights: [
      "A canonical TaskRecord schema and an append-only JSONL logger that computes cost per call.",
      "Three grading paths: test-based, rubric and LLM-judge.",
      "The LLM judge is not trusted until it is calibrated against a human-labelled sample.",
      "Experiment hypotheses are pre-registered in config before any routing code is written.",
    ],
  },
  {
    slug: "fog-edge-bus-network",
    title: "Fog & Edge Bus Network",
    full: "Congestion sensing for city buses",
    tagline: "Edge nodes on buses, fog stations at stops, a cloud logger behind them.",
    year: "2026",
    domain: "Fog computing · IoT",
    stack: ["Arduino", "MQTT (Mosquitto)", "Python", "Docker", "SQL"],
    links: { repo: `${GH}/Fog-and-Edge` },
    summary:
      "A three-tier architecture for public transport. Bus nodes publish telemetry over MQTT, fog stations near stops detect choke points, predict congestion and estimate demand locally, and only summaries travel to the cloud logger. Decisions stay close to the road, which cuts latency and bandwidth.",
    highlights: [
      "Fog modules: choke detector, congestion predictor and demand estimator.",
      "Separate Mosquitto brokers for fog and cloud tiers; cloud logger runs in Docker with an SQL store.",
    ],
  },
  {
    slug: "defence-threat-intelligence",
    title: "Defence Threat Intelligence",
    full: "ML on the Global Terrorism Database",
    tagline: "Anomaly detection, country risk clustering and threat prediction in one analyst console.",
    year: "2026",
    domain: "Applied ML · Geopolitics",
    stack: ["Python", "Streamlit", "scikit-learn", "Jupyter"],
    links: { repo: `${GH}/Global-Terrorism-Defence-Dashboard` },
    summary:
      "Built during my Def-Space internship at BSERC: a nine-module Streamlit dashboard on the Global Terrorism Database. It maps incidents worldwide, profiles countries, predicts threat levels and forecasts trends, with the full analysis in an accompanying notebook.",
    highlights: [
      "Isolation Forest for anomalous incidents.",
      "K-Means clustering of countries into Critical, High, Medium and Low risk.",
      "Random Forest threat-level classifier and trend-forecast coefficients.",
    ],
  },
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
