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
  domain: "https://porchezhian.in",
  role: "Builder · CS Engineering, VIT Chennai",
  tagline:
    "I build full-stack products, AI research tooling and low-level systems, usually all three in the same month.",
  location: "Chennai, India",
  email: "mepeppo250@gmail.com",
  links: {
    github: GH,
    linkedin: "https://www.linkedin.com/in/porchezhian/",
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
      [`${RAW}/aros/HEAD/docs/assets/dashboard_view.png`, "Active research workspace with live resources collected"],
      [`${RAW}/aros/HEAD/docs/assets/dossier_report_view.png`, "Generated dossier report"],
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
    ],
    images: [
      [`${RAW}/Tudari/HEAD/docs/assets/home%20page.png`, "Home dashboard"],
      [`${RAW}/Tudari/HEAD/docs/assets/note%20editor.png`, "Canvas note editor"],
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
      "NutriMess gives students the week's menu scoped to their block and caterer, with calories, macros, ingredients and allergen labels on every dish. Night-mess meals can be pre-ordered with a token and a live status tracker, and caterers and admins get dashboards on satisfaction and waste.",
    highlights: [
      "Order status pushed to students in under 500 ms through Postgres change listeners over WebSockets.",
      "Dietary profiles (Veg, Non-Veg, Vegan, Jain) and allergen cross-matching that block conflicting orders.",
      "Caterers upload a weekly Excel sheet and the whole schedule is ingested in seconds with SheetJS.",
      "Row Level Security policies separate what students, caterers and admins can read and write.",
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
    summary:
      "A portable, deterministic emulator of a real-time operating system kernel. It simulates scheduling algorithms, resource synchronisation, deadlock detection and resolution, power management and fault detection, and renders everything on a multi-panel, colour-coded ANSI dashboard that runs on Windows, Linux and macOS.",
    highlights: [
      "Pluggable schedulers, including Earliest Deadline First.",
      "Deadlock injection mode to watch the kernel detect and recover in real time.",
      "Deterministic runs, so the same workload always produces the same trace and tests are repeatable.",
      "Kernel, platform layer and UI kept in separate modules behind one header.",
    ],
    images: [
      [`${RAW}/RTOS-Emulation/HEAD/docs/images/edf.png`, "EDF scheduling on the terminal dashboard"],
      [`${RAW}/RTOS-Emulation/HEAD/docs/images/deadlock_injection.png`, "Deadlock injection and recovery"],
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
      "Built for fellow VIT Chennai students during FFCS and add/drop. It logs in to VTOP, lists every slot, venue, faculty and seat count, then polls the slot you want and registers or swaps the instant a seat opens, even for slots that are full or hidden.",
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
    full: "Read the label for me",
    tagline: "OCR on packaged-food labels, then a score and a plain-language explanation.",
    year: "2026",
    domain: "OCR · Health",
    stack: ["Python", "OCR", "GitHub Actions"],
    links: { repo: `${GH}/Food-Detective` },
    summary:
      "Point it at a nutrition label: it reads the text, corrects OCR errors, enriches ingredients with external data, scores the product against daily limits and explains the result in plain words.",
    highlights: ["Pipeline split into OCR, correction, enrichment, scoring and explanation modules, with caching and CI tests."],
  },
  {
    slug: "personal-ai-tutor",
    title: "Personal AI Tutor",
    full: "A tutor grounded in your material",
    tagline: "Retrieval-augmented tutor with an API, a UI and a one-command Docker setup.",
    year: "2026",
    domain: "LLM · RAG",
    stack: ["Python", "FastAPI", "Docker", "GitHub Actions"],
    links: { repo: `${GH}/Personal-AI-Tutor` },
    summary:
      "Index your course material, then ask questions and get answers grounded in it. Ships as an API plus UI with Docker Compose, CI and documentation for architecture, deployment and contributing.",
    highlights: ["Separate index-build script so the knowledge base can be refreshed without redeploying."],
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
];

// ── RESEARCH ─────────────────────────────────────────────────
export const research = [
  {
    slug: "smart-license-plate",
    title: "Smart License Plate",
    full: "Embedded vehicle identification",
    tagline: "ESP32 nodes on the car and the road that exchange encrypted plate data.",
    year: "2026",
    status: "Patent work",
    area: "Embedded systems · IoT security",
    stack: ["ESP32", "Arduino", "Ultrasonic sensing", "Flask", "HTMX", "Cryptography"],
    links: { repo: `${GH}/Smart-License-Plate` },
    summary:
      "A vehicle carries an ESP32 node instead of relying only on a printed plate. A ground-sensor node detects the vehicle passing and the two exchange identity data, which a server stores encrypted. Authorised operators can register vehicles, view logs and decrypt records through a web console.",
    highlights: [
      "Car node and ground-sensor node firmware on ESP32, with ultrasonic presence detection.",
      "Flask server with HTMX views for registrations, logs and controlled decryption.",
      "Encryption utilities so plate data in transit and at rest isn't readable without a key.",
    ],
  },
  {
    slug: "enterprise-ai-execution-layer",
    title: "Enterprise AI Execution Layer",
    full: "Phase 0: instrumentation",
    tagline: "Measure first: a pre-registered benchmark harness before any routing claim is allowed.",
    year: "2026",
    status: "Ongoing",
    area: "LLM systems · Evaluation",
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
    status: "Prototype",
    area: "Fog computing · IoT",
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
    status: "Complete",
    area: "Applied ML · Geopolitics",
    stack: ["Python", "Streamlit", "scikit-learn", "Jupyter"],
    links: { repo: `${GH}/Global-Terrorism-Defence-Dashboard` },
    summary:
      "A nine-module Streamlit dashboard built on the Global Terrorism Database. It maps incidents worldwide, profiles countries, predicts threat levels and forecasts trends, with the full analysis in an accompanying notebook.",
    highlights: [
      "Isolation Forest for anomalous incidents.",
      "K-Means clustering of countries into Critical, High, Medium and Low risk.",
      "Random Forest threat-level classifier and trend-forecast coefficients.",
    ],
  },
];

// ── EXPERIENCE ───────────────────────────────────────────────
// TODO(Porchezhian): add your internships / roles here. Copy the
// shape of an entry; `kind` is shown as the label (Internship, Role,
// Education, Leadership…). Entries with `placeholder: true` are hidden
// from the live site.
export const experience = [
  {
    slug: "adsmash",
    kind: "Internship",
    title: "GTM Engineering Intern",
    org: "AdSmash AI",
    // TODO(Porchezhian): add your start month, e.g. "Aug 2026 – Dec 2026"
    period: "Completed Dec 2026",
    location: "Remote",
    tagline: "Research, SEO strategy and an AI content pipeline for AdSmash's go-to-market team.",
    stack: ["GTM engineering", "SEO strategy", "AI content pipelines", "Product research"],
    links: { letter: "/docs/adsmash-internship-feedback.pdf" },
    summary:
      "Worked on GTM engineering at AdSmash AI: researching and shaping product ideas for the company's content engine, putting together its SEO strategy, and improving the pipeline that turns stories into published content. Owned projects end to end, from research to shipped work.",
    highlights: [
      "Researched and proposed product ideas for the content engine that the team used as its direction.",
      "Wrote the SEO strategy for AdSmash's content.",
      "Kept improving the content pipeline on my own initiative, without being asked.",
      "Took projects from start to finish with little handholding.",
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
    slug: "vit-chennai",
    kind: "Education",
    title: "B.Tech, Computer Science & Engineering",
    org: "VIT Chennai",
    period: "2023 – 2027",
    location: "Chennai, India",
    tagline: "Final-year CSE student. Most of what's on this site started as a side project during term.",
    stack: [],
    summary:
      "Studying computer science at Vellore Institute of Technology, Chennai. Coursework and projects span operating systems, embedded systems, fog and edge computing, machine learning and full-stack development.",
    highlights: [
      "Built VITC FFCS Sniper and NutriMess for problems fellow students face every semester.",
      "Embedded project with patent work (Smart License Plate).",
    ],
  },
];
