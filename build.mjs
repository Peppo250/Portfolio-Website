// Static site generator for porchezhian.in. No dependencies.
// Usage: node build.mjs  → writes ./dist (Vercel serves it with cleanUrls).
import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync } from "node:fs";
import { site, projects, research, experience, updates, certifications, skills, resume } from "./content.mjs";
import { trostPage } from "./trost.mjs";
import { hrmsPage } from "./hrms.mjs";

const OUT = "dist";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync("public", OUT, { recursive: true });

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
const exp = experience.filter((e) => !e.placeholder);
const pages = [];

const ICON = {
  arrow: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`,
  gh: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>`,
  download: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
  expand: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`,
  win: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.8-1.3L21 3v8.5h-9.2V4.2ZM3 12.8h7.5v7.1L3 18.8v-6Zm8.8 0H21V21l-9.2-1.3v-6.9Z"/></svg>`,
};

// ── layout ──────────────────────────────────────────────────
function layout({ path, title, description, body, section = "", jsonld = "", scripts = "", seoTitle = "", noindex = false, crumbs = null, ogType = "website", head = "", ogImage: customOg = "" }) {
  const url = site.domain + (path === "/" ? "/" : path);
  const fullTitle = seoTitle || (path === "/" ? `${site.seoName} · ${site.headline}` : `${title} · ${site.seoName}`);
  const desc = clip(description, 158);
  const ogImage = customOg || `${site.domain}/og.png`;
  // Breadcrumbs for every inner page (Home › Section › Page)
  const trail = crumbs || (path === "/" || noindex ? [] : [["Home", "/"], ...(section && section !== path ? [[section.slice(1).replace(/^./, (c) => c.toUpperCase()), section]] : []), [title, path]]);
  const crumbLd = trail.length > 1 ? ld({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: trail.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: site.domain + (p === "/" ? "/" : p) })) }) : "";
  const nav = [
    ["/research", "Research"],
    ["/projects", "Projects"],
    ["/experience", "Experience"],
    ["/about", "About"],
  ]
    .map(([h, l]) => `<a href="${h}"${section === h ? ' aria-current="page"' : ""}>${l}</a>`)
    .join("");
  if (!noindex) pages.push(path);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${esc(site.fullName)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
${noindex ? "" : `<link rel="canonical" href="${url}">`}
${site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">` : ""}
<meta property="og:site_name" content="${esc(site.seoName)}">
<meta property="og:locale" content="en_IN">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.seoName)}: ${esc(site.headline)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@me_peppo">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="theme-color" content="#F3F4EE" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0B0C09" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable summary">
${head}
${Object.values(site.links).map((h) => `<link rel="me" href="${h}">`).join("\n")}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Hanken+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/style.css">
<script>try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
${jsonld}
${crumbLd}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top-in">
    <a class="mark" href="/" aria-label="${esc(site.name)}, home"><span class="mark-p">P</span><span class="mark-dot"></span></a>
    <nav class="nav" id="nav">${nav}</nav>
    <div class="top-tools">
      <a class="cv-pill" href="${resume.href}" target="_blank" rel="noopener">Résumé<span class="cv-ext"> PDF</span></a>
      <button class="tbtn" id="theme" type="button" aria-label="Toggle colour theme"><span class="sun"></span></button>
      <button class="tbtn menu" id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div class="foot-big">
      <p class="eyebrow">Say hello</p>
      <p class="foot-mail"><span class="sel">${esc(site.email)}</span> <button class="copy" type="button" data-copy="${esc(site.email)}">Copy</button></p>
    </div>
    <ul class="foot-links">
      <li><a href="${site.links.github}" rel="me noopener" target="_blank">GitHub</a></li>
      <li><a href="${site.links.linkedin}" rel="me noopener" target="_blank">LinkedIn</a></li>
      <li><a href="${site.links.researchgate}" rel="me noopener" target="_blank">ResearchGate</a></li>
      <li><a href="${site.links.x}" rel="me noopener" target="_blank">X</a></li>
      <li><a href="${resume.href}" target="_blank" rel="noopener">Résumé</a></li>
    </ul>
    <p class="foot-meta mono">© ${new Date().getFullYear()} ${esc(site.name)} · ${esc(site.location)} · porchezhian.in</p>
  </div>
</footer>
<script src="/assets/site.js" defer></script>
${scripts}
</body>
</html>`;
}

const clip = (t = "", n = 158) => { t = String(t).replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,;:.\s]+$/, "") + "…"; };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const isoD = (d) => { const t = new Date(d); return isNaN(t) ? d : new Date(t.getTime() - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const PERSON_ID = `${site.domain}/#person`;
const abs = (u) => (u && u.startsWith("/") ? site.domain + u : u);

// Responsive local image: [src, alt, w, h]. A "-800" variant sits next to each .webp.
function pic(img, { sizes = "(max-width: 720px) 92vw, 800px", eager = false, extra = "" } = {}) {
  const [src, alt, w, h] = img;
  const small = src.endsWith(".webp") && w > 800 ? src.replace(/\.webp$/, "-800.webp") : "";
  const srcset = small ? ` srcset="${small} 800w, ${src} ${w}w" sizes="${sizes}"` : "";
  return `<img src="${src}"${srcset} alt="${esc(alt)}"${w ? ` width="${w}" height="${h}"` : ""} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${extra}>`;
}

// Deterministic generative art for carousel slides: lime contour lines on graphite.
function slideArt(seed) {
  let x = seed * 9301 + 49297;
  const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  const f1 = 1 + rnd() * 2, f2 = 2 + rnd() * 3, ph = rnd() * 6.28, amp = 10 + rnd() * 16;
  const lines = [];
  for (let k = 0; k < 16; k++) {
    const y0 = 8 + k * 15;
    let d = "";
    for (let px = 0; px <= 400; px += 10) {
      const t = px / 400;
      const y = y0 + Math.sin(t * 6.28 * f1 + ph + k * 0.35) * amp * (0.4 + t) + Math.sin(t * 6.28 * f2 + k * 0.7) * amp * 0.35;
      d += `${px ? "L" : "M"}${px} ${y.toFixed(1)}`;
    }
    lines.push(`<path d="${d}" opacity="${(0.18 + (k / 16) * 0.6).toFixed(2)}"/>`);
  }
  const cx = 250 + rnd() * 110, cy = 30 + rnd() * 60;
  return `<svg class="sl-svg" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<g fill="none" stroke="currentColor" stroke-width="1.2">${lines.join("")}</g>
<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="46" class="sl-orb"/>
<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="66" fill="none" stroke="currentColor" stroke-dasharray="2 6" opacity=".7"/>
</svg>`;
}

const chips = (arr, cls = "chip") => (arr || []).map((s) => `<li class="${cls}">${esc(s)}</li>`).join("");

const linkRow = (links = {}) =>
  [
    links.download && `<a class="btn btn-pop" href="${links.download}" download>${ICON.download}Download ZIP${ICON.arrow}</a>`,
    links.live && `<a class="btn btn-live" href="${links.live}" target="_blank" rel="noopener"><span class="pulse"></span>${esc(host(links.live))}${ICON.arrow}</a>`,
    links.release && `<a class="btn" href="${links.release}" target="_blank" rel="noopener">GitHub Release${ICON.arrow}</a>`,
    links.repo && `<a class="btn" href="${links.repo}" target="_blank" rel="noopener">${ICON.gh}Source${ICON.arrow}</a>`,
    links.letter && `<a class="btn" href="${links.letter}" target="_blank" rel="noopener">Read the feedback letter (PDF)${ICON.arrow}</a>`,
    links.project && `<a class="btn" href="${links.project}">See the project${ICON.arrow}</a>`,
    links.paper && `<a class="btn" href="${links.paper}" target="_blank" rel="noopener">Read the paper${ICON.arrow}</a>`,
  ]
    .filter(Boolean)
    .join("");

function testimonial(t, { full = false, href = "" } = {}) {
  if (!t) return "";
  return `<figure class="quote${full ? " quote-full" : ""}">
  <blockquote><p>${esc(t.quote)}</p></blockquote>
  ${full && t.more ? `<dl class="qmore">${t.more.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>“${esc(v)}”</dd></div>`).join("")}</dl>` : ""}
  <figcaption><span class="qby">${esc(t.by)}</span><span class="mono">${esc(t.role)}</span>${href ? `<a class="more" href="${href}">Read more ${ICON.arrow}</a>` : ""}</figcaption>
</figure>`;
}

// ── home ────────────────────────────────────────────────────
function activityStrip() {
  const months = [];
  const [first] = site.activity;
  let [y, m] = first[0].split("-").map(Number);
  const last = site.activity.at(-1)[0];
  while (true) {
    const key = `${y}-${String(m).padStart(2, "0")}`;
    months.push(key);
    if (key === last) break;
    m++; if (m > 12) { m = 1; y++; }
  }
  const short = (k) => new Date(k + "-01T00:00:00").toLocaleString("en", { month: "short" });
  const cols = months
    .map((k) => {
      const repos = site.activity.filter(([mm]) => mm === k).map(([, r]) => r);
      const dots = repos
        .map((r) => `<a class="dot" href="${site.links.github}/${r}" target="_blank" rel="noopener" aria-label="${esc(r)}" data-tip="${esc(r)}"></a>`)
        .join("");
      const long = k.endsWith("-01") || k === months[0];
      const label = long ? `<span class="m-long">${short(k)} ’${k.slice(2, 4)}</span><span class="m-short">${short(k)[0]}</span>` : short(k)[0];
      return `<div class="col${repos.length ? "" : " empty"}"><div class="dots">${dots}</div><span class="mlab mono">${label}</span></div>`;
    })
    .join("");
  return `<figure class="strip" aria-label="Public GitHub repositories by month">
  <div class="strip-grid" style="--n:${months.length}">${cols}</div>
  <figcaption class="mono"><b>${site.activity.length}</b> public repositories · ${short(months[0])} ${months[0].slice(0, 4)} → ${short(last)} ${last.slice(0, 4)} <span class="hint">hover a dot</span></figcaption>
</figure>`;
}

function featuredCard(p, i) {
  const img = p.images?.[0];
  const size = i === 0 ? "f-hero" : i < 3 ? "f-half" : "f-third";
  return `<article class="fcard ${size}">
  <a class="fcard-link" href="/projects/${p.slug}" aria-label="${esc(p.title)}: read more"></a>
  <div class="fcard-text">
    <p class="eyebrow">${esc(p.domain)}</p>
    <h3>${esc(p.title)}</h3>
    <p class="fcard-tag">${esc(p.tagline)}</p>
    ${p.stats ? `<dl class="stats">${p.stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
    <ul class="chips">${chips(p.stack.slice(0, i === 0 ? 8 : 4))}</ul>
    ${p.links.live ? `<a class="live-chip" href="${p.links.live}" target="_blank" rel="noopener"><span class="pulse"></span>${esc(host(p.links.live))}</a>` : ""}
  </div>
  ${i === 0 && img ? `<div class="fcard-shot">${pic(img)}</div>` : ""}
</article>`;
}

function certCard(c) {
  const img = c.slug ? `/certificates/${c.slug}-thumb.webp` : "";
  const full = c.slug ? `/certificates/${c.slug}.webp` : "";
  const orig = c.slug && c.pdf ? `/certificates/${c.slug}.pdf` : "";
  const body = `<span class="cert-body"><span class="cert-n">${esc(c.title)}</span><span class="cert-by mono">${esc([c.issuer, c.date].filter(Boolean).join(" · "))}</span></span>`;
  if (!img) return `<li class="cert cert-noimg"><div class="cert-card">${body}</div></li>`;
  return `<li class="cert"><button type="button" class="cert-card" data-cert-full="${full}" data-cert-pdf="${orig}" data-cert-verify="${c.verify || ""}" data-cert-title="${esc(c.title)}" data-cert-meta="${esc([c.issuer, c.date].filter(Boolean).join(" · "))}">
    <span class="cert-thumb"><img src="${img}" alt="${esc(c.title)} certificate" loading="lazy" decoding="async" width="640" height="460"></span>
    ${body}
  </button></li>`;
}

function certGrid(list) {
  return `<ul class="certs">${list.map(certCard).join("")}</ul>`;
}

const certViewer = `<dialog class="viewer" id="viewer" aria-label="Certificate">
  <div class="viewer-in">
    <div class="viewer-head">
      <div><p class="viewer-t" id="viewer-t"></p><p class="viewer-m mono" id="viewer-m"></p></div>
      <button type="button" class="car-btn" id="viewer-close" aria-label="Close">✕</button>
    </div>
    <img id="viewer-img" alt="">
    <div class="viewer-links" id="viewer-links"></div>
  </div>
</dialog>`;

function certSection() {
  if (!certifications?.length) return "";
  const groups = [...new Set(certifications.map((c) => c.group))];
  return `
<section class="sec" id="certificates">
  <div class="wrap">
    <div class="sec-head"><h2>Certificates</h2><span class="mono" style="color:var(--muted)">${certifications.length} credentials · tap to view</span></div>
    ${groups.map((g) => `<h3 class="cert-group eyebrow">${esc(g)}</h3>${certGrid(certifications.filter((c) => c.group === g))}`).join("")}
  </div>
</section>${certViewer}`;
}

// Resolve "projects/aros" → { item, href }
function resolveRef(ref) {
  const [base, slug] = ref.split("/");
  const list = { projects, research, experience: exp }[base] || [];
  const item = list.find((x) => x.slug === slug);
  return item ? { item, href: `/${base}/${slug}`, base } : null;
}

function slide(u, i) {
  const r = resolveRef(u.ref);
  if (!r) return "";
  const p = r.item;
  const img = p.images?.[0];
  const small = r.base === "research" ? p.venue || p.type : r.base === "experience" ? p.title : p.domain;
  const big = u.label || p.title;
  const visual = img
    ? `<div class="sl-vis sl-img">${pic(img, { sizes: "(max-width: 720px) 84vw, 380px" })}<span class="sl-small mono">${esc(p.domain || "")}</span></div>`
    : `<div class="sl-vis sl-art">${slideArt(i + 3)}<span class="sl-small mono">${esc(small || "")}</span><span class="sl-big">${esc(big)}</span></div>`;
  return `<li class="slide" aria-roledescription="slide" aria-label="${i + 1} of ${updates.length}">
  <a class="sl" href="${r.href}">
    ${visual}
    <span class="sl-body">
      <span class="sl-meta mono"><span class="sl-kind sl-k-${esc(u.kind.toLowerCase())}">${esc(u.kind)}</span>${esc(u.date)}</span>
      <span class="sl-t">${esc(u.headline || p.title)}</span>
      <span class="sl-d">${esc(u.note || p.tagline)}</span>
      <span class="sl-go">Read more ${ICON.arrow}</span>
    </span>
  </a>
</li>`;
}

function hero() {
  const name = site.name.split("").map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
  const roles = site.roles || [];
  return `
<section class="hero" aria-label="Introduction">
  <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
  <div class="hero-scrim" aria-hidden="true"></div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <p class="hero-eye mono"><span class="pulse"></span>Software Engineer · Open to SDE roles · ${esc(site.location)}</p>
      <h1 class="hero-name" aria-label="${esc(site.name)}">${name}</h1>
      <p class="hero-is">is a <span class="hero-role-word" id="role-word" data-roles="${esc(JSON.stringify(roles))}">${esc(roles[0] || "")}</span></p>
      <p class="hero-lede">${esc(site.tagline)}</p>
      <div class="hero-cta">
        <a class="btn btn-pop" href="#latest">See what's new ${ICON.arrow}</a>
        <a class="btn btn-ghost" href="/research">Read the research ${ICON.arrow}</a>
        <a class="btn btn-ghost" href="${resume.href}" target="_blank" rel="noopener">Résumé (PDF) ${ICON.arrow}</a>
      </div>
    </div>
    <figure class="hero-portrait">
      <div class="portrait-frame">
        <img src="/images/porchezhian-413.webp" alt="Portrait of ${esc(site.fullName)}" width="413" height="531" fetchpriority="high" decoding="async" onerror="this.closest('.hero-portrait').classList.add('no-photo')">
        <span class="portrait-mono" aria-hidden="true">P</span>
      </div>
      <figcaption class="mono">${esc(site.role)}</figcaption>
    </figure>
  </div>
  <div class="wrap hero-foot">
    <p class="hero-fig mono">Fig. 1: a procedurally generated normal map (fBm Perlin noise, seed <span id="hero-seed">1619</span>), the kind of texture my papers hide data in. Move the cursor to light it.</p>
    <div class="hero-tools" role="group" aria-label="Texture view">
      <button type="button" class="chip-btn" id="hero-mode" aria-pressed="false">Show normal map</button>
      <button type="button" class="chip-btn" id="hero-seed-btn">Reseed</button>
    </div>
  </div>
</section>`;
}

// Answer-first Q&A, shown on the home page and marked up as FAQPage
// so search engines and AI assistants can quote it directly.
function faqs() {
  const pubs = research.filter((r) => r.type !== "Patent application");
  const patent = research.find((r) => r.type === "Patent application");
  const jobs = exp.filter((e) => e.kind === "Internship");
  const herc = exp.find((e) => e.slug === "nasa-herc");
  const edu = exp.find((e) => e.slug === "vit-chennai");
  const top = ["aros", "tudari", "lpg-catering-intelligence", "rtos-emulator"].map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
  const list = (a) => a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a.at(-1)}` : a[0];
  return [
    [`Who is ${site.seoName}?`,
      `${site.seoName} (${site.fullName}) is a software engineer, AI engineer and full-stack developer from ${site.location}, in the final year of a B.Tech in Computer Science and Engineering at VIT Chennai (${edu?.period || "2023–2027"}). ${site.fullName} builds AI systems, full-stack products and low-level software, has ${pubs.length} peer-reviewed papers and a published Indian patent application, and placed 6th globally at NASA HERC 2026.`],
    [`What research has ${site.seoName} published?`,
      `${list(pubs.map((r) => `“${r.full}” (${r.venueShort}, ${r.published})`))}.${patent ? ` ${site.seoName} is also a co-inventor on Indian patent application “${patent.full}”, published ${patent.published}.` : ""}`],
    [`Where has ${site.seoName} worked?`,
      `${list(jobs.map((e) => `${e.title} at ${e.org.split(" (")[0]} (${e.period})`))}.${herc ? ` As Social Media Lead of Team MOVIS, ${site.seoName} was part of the team that placed 6th in the world at the NASA Human Exploration Rover Challenge 2026.` : ""}`],
    [`What has ${site.seoName} built?`,
      `${projects.length} projects, including ${list(top.map((p) => `${p.title} (${p.tagline.replace(/\.$/, "").toLowerCase()})`))}. Main skills: ${skills.slice(0, 4).flatMap(([, v]) => v.slice(0, 3)).join(", ")}.`],
    [`How can I contact ${site.seoName}?`,
      `Email ${site.email}, or message on LinkedIn (${site.links.linkedin}). The current résumé is at ${site.domain}${resume.href}.`],
  ];
}

function home() {
  const hubs = [
    ["/research", "Research", research.length, "A patent and papers in Scientific Reports and IEEE"],
    ["/projects", "Projects", projects.length, "Products and tools I've built and shipped"],
    ["/experience", "Experience", exp.length, "Internships, client work, competitions and leadership"],
  ];
  const body = `
${hero()}

<section class="sec latest" id="latest" aria-roledescription="carousel" aria-label="Latest updates">
  <div class="wrap sec-head">
    <h2>Latest</h2>
    <div class="car-ctrl">
      <button type="button" class="car-btn" id="car-prev" aria-label="Previous slide">←</button>
      <button type="button" class="car-btn" id="car-play" aria-label="Pause autoplay" aria-pressed="true">❚❚</button>
      <button type="button" class="car-btn" id="car-next" aria-label="Next slide">→</button>
    </div>
  </div>
  <div class="car" id="car" tabindex="0">
    <ol class="car-track">${updates.map(slide).join("")}</ol>
  </div>
  <div class="wrap"><div class="car-progress" aria-hidden="true"><span id="car-bar"></span></div></div>
</section>

${(() => { const e = exp.find((x) => x.testimonial); return e ? `<section class="sec"><div class="wrap">${testimonial(e.testimonial, { href: `/experience/${e.slug}` })}</div></section>` : ""; })()}

<section class="sec" id="what-i-do">
  <div class="wrap">
    <div class="sec-head"><h2>Software engineer, AI engineer &amp; full-stack developer</h2></div>
    <ul class="dos">
      <li class="do">
        <h3>AI &amp; LLM engineering</h3>
        <p>Agentic AI, retrieval-augmented generation (RAG) and machine learning in Python: LangChain, Ollama, Qdrant, ChromaDB and FastAPI. See <a href="/projects/aros">AROS</a>, an agentic research platform, and <a href="/projects/lpg-catering-intelligence">LPG Catering Intelligence</a>, ML plus operations research.</p>
      </li>
      <li class="do">
        <h3>Full-stack web development</h3>
        <p>Production web apps with React, TypeScript, Node.js, Express, FastAPI, PostgreSQL and MongoDB, deployed on Vercel and AWS. See <a href="/projects/tudari">Tudari</a>, a local-first study app, and <a href="/projects/last-mile-delivery-tracker">Last-Mile Delivery Tracker</a>.</p>
      </li>
      <li class="do">
        <h3>Systems programming</h3>
        <p>Low-level software in C: operating-system scheduling, concurrency and memory management. See the <a href="/projects/rtos-emulator">RTOS emulator</a> with six real-time schedulers and deadlock recovery.</p>
      </li>
      <li class="do">
        <h3>Research &amp; patents</h3>
        <p>Peer-reviewed papers in <a href="/research/hbre-normal-map-steganography">Scientific Reports</a> and <a href="/research/acmo-nosql-cost-modeling">IEEE Access</a> on steganography and NoSQL query optimisation, plus a <a href="/research/vehicle-occupancy-patent">published Indian patent application</a>.</p>
      </li>
    </ul>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-head"><h2>Explore</h2></div>
    <ul class="hubs">
      ${hubs
        .map(
          ([h, l, n, d]) => `<li><a class="hub" href="${h}">
        <span class="hub-n mono">${String(n).padStart(2, "0")}</span>
        <span class="hub-l">${l}</span>
        <span class="hub-d">${d}</span>
        <span class="hub-a">${ICON.arrow}</span>
      </a></li>`
        )
        .join("")}
    </ul>
  </div>
</section>

<section class="sec" id="faq">
  <div class="wrap">
    <div class="sec-head"><h2>Quick answers</h2></div>
    <div class="faq">${faqs().map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-head"><h2>Shipping log</h2><a class="more" href="${site.links.github}" target="_blank" rel="noopener">GitHub ${ICON.arrow}</a></div>
    ${activityStrip()}
  </div>
</section>`;
  const jsonld = ld({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", "@id": `${site.domain}/#website`, url: site.domain + "/", name: site.seoName,
        description: site.tagline, inLanguage: "en", publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage", "@id": `${site.domain}/#profile`, url: site.domain + "/", name: `${site.seoName} · ${site.headline}`,
        mainEntity: { "@id": PERSON_ID }, isPartOf: { "@id": `${site.domain}/#website` }, dateModified: new Date().toISOString().slice(0, 10),
      },
      {
        "@type": "FAQPage", "@id": `${site.domain}/#faq`, url: site.domain + "/#faq", about: { "@id": PERSON_ID },
        mainEntity: faqs().map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      {
        "@type": "Person", "@id": PERSON_ID, name: site.fullName, alternateName: site.altNames,
        givenName: "Porchezhian", familyName: "Ramkumar", url: site.domain + "/",
        image: `${site.domain}/images/porchezhian.png`, email: `mailto:${site.email}`,
        jobTitle: ["Software Engineer", "AI Engineer", "Full-Stack Developer"], description: site.description,
        address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology, Chennai", url: "https://chennai.vit.ac.in/" },
        worksFor: { "@type": "Organization", name: "AdSmash (Smash Labs Pvt. Ltd.)", url: "https://adsmash.ai" },
        knowsAbout: site.knowsAbout,
        hasOccupation: { "@type": "Occupation", name: "Software Engineer", skills: skills.flatMap(([, v]) => v).join(", ") },
        affiliation: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology, Chennai" },
        subjectOf: research.map((r) => ({ "@type": r.type === "Patent application" ? "CreativeWork" : "ScholarlyArticle", name: r.full, url: `${site.domain}/research/${r.slug}` })),
        award: ["6th place globally, NASA Human Exploration Rover Challenge 2026"],
        hasCredential: certifications.filter((c) => c.group === "Professional").map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.title, recognizedBy: { "@type": "Organization", name: c.issuer.split(" · ")[0] } })),
        sameAs: Object.values(site.links),
      },
    ],
  });
  return layout({ path: "/", title: site.name, description: site.description, body, jsonld, scripts: '<script src="/assets/hero.js" defer></script>', head: '<link rel="preload" as="image" href="/images/porchezhian-413.webp" type="image/webp" fetchpriority="high">' });
}

// ── hubs ────────────────────────────────────────────────────
function hub({ path, title, intro, items, row, extra = "", seoTitle = "", description = "" }) {
  const body = `
<section class="phead">
  <div class="wrap">
    <p class="eyebrow">${String(items.length).padStart(2, "0")} entries</p>
    <h1>${title}</h1>
    <p class="phead-lede">${intro}</p>
  </div>
</section>
<section class="sec sec-tight">
  <div class="wrap">
    <ol class="index">${items.map(row).join("")}</ol>
  </div>
</section>${extra}`;
  const jsonld = ld({
    "@context": "https://schema.org", "@type": "CollectionPage", name: seoTitle || title, url: site.domain + path,
    description: description || intro, isPartOf: { "@id": `${site.domain}/#website` }, about: { "@id": PERSON_ID },
    mainEntity: { "@type": "ItemList", numberOfItems: items.length, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.domain}${path}/${p.slug}`, name: p.title })) },
  });
  return layout({ path, title, description: description || intro, body, section: path, jsonld, seoTitle, crumbs: [["Home", "/"], [title, path]] });
}

const indexRow = (base, meta) => (p) => `<li><a class="irow" href="${base}/${p.slug}">
  <span class="irow-meta mono">${esc(meta(p))}</span>
  <span class="irow-main">
    <span class="irow-t">${esc(p.title)}${p.links?.live ? ` <span class="live-dot" title="Live"></span>` : ""}</span>
    <span class="irow-d">${esc(p.tagline)}</span>
  </span>
  <span class="irow-side">${esc(p.domain || p.area || p.org || "")}</span>
  <span class="irow-a">${ICON.arrow}</span>
</a></li>`;

// ── game product page ───────────────────────────────────────
function gameDetail({ base, label, item: p, list, prev, next }) {
  const g = p.game;
  const shots = p.images || [];
  const heroShot = shots[0];
  const slidesJson = esc(JSON.stringify(shots.map(([src, alt, w, h, tag]) => ({
    src,
    small: src.endsWith(".webp") && w > 800 ? src.replace(/\.webp$/, "-800.webp") : src,
    alt,
    w,
    h,
    tag: tag || "",
  }))));
  const navBar = list.length > 1
    ? `<nav class="pn wrap" aria-label="More ${label.toLowerCase()}">
  ${prev ? `<a href="${base}/${prev.slug}"><span class="mono">← Previous</span><b>${esc(prev.title)}</b></a>` : "<span></span>"}
  ${next ? `<a href="${base}/${next.slug}" class="pn-next"><span class="mono">Next →</span><b>${esc(next.title)}</b></a>` : ""}
</nav>`
    : "";

  const body = `
<article class="gp" data-gp>
<section class="gp-hero">
  <div class="gp-hero-scrim" aria-hidden="true"></div>
  <div class="wrap gp-hero-in">
    <nav class="crumbs mono gp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="${base}">${label}</a><span>/</span><span aria-current="page">${esc(p.title)}</span></nav>
    <div class="gp-hero-grid">
      <div class="gp-hero-copy">
        <p class="gp-badge mono"><span class="pulse"></span><span>v${esc(g.version)} · ${esc(g.platform)} · Free download</span></p>
        <h1 class="gp-title">${esc(p.title)}</h1>
        <p class="gp-sub">${esc(p.full)}</p>
        <blockquote class="gp-quote">“Feed people. Don’t count the bowls.”</blockquote>
        <p class="gp-summary">${esc(p.summary)}</p>
        <div class="gp-actions">
          <a class="gp-dl-btn" href="${p.links.download}" download>
            <span class="gp-dl-ico">${ICON.download}</span>
            <span class="gp-dl-txt">
              <strong>Download Now</strong>
              <span class="mono">Windows · ${esc(g.fileName)} · ${esc(g.fileSize)}</span>
            </span>
          </a>
          <a class="gp-btn-ghost" href="#screenshots">Screenshots</a>
          <a class="gp-btn-ghost" href="#download">How to play</a>
          <a class="gp-btn-ghost" href="${p.links.repo}" target="_blank" rel="noopener">${ICON.gh}Source</a>
        </div>
        <p class="gp-trust mono">${ICON.win}<span>Windows 10/11 (64-bit) · ${esc(g.renderer)} · Hosted on <a href="${p.links.release}" target="_blank" rel="noopener">GitHub Releases</a></span></p>
      </div>

      <div class="gp-stage" id="screenshots" data-gp-gallery="${slidesJson}">
        <div class="gp-frame">
          <button type="button" class="gp-stage-open" id="gp-stage-open" aria-label="Open full-size screenshot viewer">
            ${heroShot ? pic(heroShot, { sizes: "(max-width: 900px) 94vw, 680px", eager: true, extra: ' id="gp-main-img"' }) : ""}
          </button>
          <div class="gp-frame-foot">
            <div class="gp-frame-meta">
              <span class="gp-tag mono" id="gp-tag">${esc(heroShot?.[4] || "Screenshot")} · 01 / ${String(shots.length).padStart(2, "0")}</span>
              <p class="gp-cap" id="gp-cap">${esc(heroShot?.[1] || "")}</p>
            </div>
            <div class="gp-nav-btns">
              <button type="button" class="gp-icon-btn" id="gp-prev" aria-label="Previous screenshot">←</button>
              <button type="button" class="gp-icon-btn" id="gp-next" aria-label="Next screenshot">→</button>
              <button type="button" class="gp-icon-btn" id="gp-zoom-btn" aria-label="View fullscreen">${ICON.expand}</button>
            </div>
          </div>
        </div>
        <ul class="gp-thumbs" role="list" aria-label="Game screenshots">
          ${shots.map((im, i) => `<li><button type="button" class="gp-thumb${i === 0 ? " active" : ""}" data-gp-idx="${i}" aria-label="${esc(im[4] || `Screenshot ${i + 1}`)}: ${esc(im[1])}" aria-pressed="${i === 0 ? "true" : "false"}">${pic(im, { sizes: "160px", eager: i < 4 })}<span>${esc(im[4] || "")}</span></button></li>`).join("")}
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="gp-band">
  <div class="wrap gp-stats">
    ${(p.stats || []).map(([k, v]) => `<div><dd>${esc(v)}</dd><dt class="mono">${esc(k)}</dt></div>`).join("")}
  </div>
</section>

<section class="sec gp-sec">
  <div class="wrap">
    <div class="sec-head gp-head">
      <div>
        <p class="eyebrow">Life in Oakhaven</p>
        <h2>Why it plays different</h2>
      </div>
      <p class="gp-hook">${esc(g.hook)}</p>
    </div>
    <ul class="gp-pillars">
      ${g.pillars.map((f, i) => `<li class="gp-card gp-reveal">
        <span class="gp-card-k mono">${String(i + 1).padStart(2, "0")} · ${esc(f.k)}</span>
        <h3>${esc(f.t)}</h3>
        <p>${esc(f.p)}</p>
      </li>`).join("")}
    </ul>
  </div>
</section>

<section class="sec gp-sec">
  <div class="wrap">
    <div class="sec-head gp-head">
      <div>
        <p class="eyebrow">Progression</p>
        <h2>From handcart to Hearth &amp; Cauldron</h2>
      </div>
      <p class="gp-hook">Five business tiers bring larger crowds and higher prices — plus rent, wages and upkeep that arrive every night whether anyone came or not.</p>
    </div>
    <ol class="gp-tiers">
      ${g.tiers.map(([num, name, desc]) => `<li class="gp-tier gp-reveal">
        <span class="gp-tier-n mono">${esc(num)}</span>
        <strong>${esc(name)}</strong>
        <span>${esc(desc)}</span>
      </li>`).join("")}
    </ol>
  </div>
</section>

<section class="sec gp-sec">
  <div class="wrap">
    <div class="sec-head gp-head">
      <div>
        <p class="eyebrow">Gallery</p>
        <h2>Inside the dioramas</h2>
      </div>
      <span class="mono gp-muted">Click any screenshot to inspect full-size</span>
    </div>
    <div class="gp-mosaic">
      ${shots.map((im, i) => `<figure class="gp-shot gp-reveal">
        <button type="button" class="gp-shot-btn" data-gp-open="${i}" aria-label="Open full-size screenshot: ${esc(im[1])}">
          ${pic(im, { sizes: i < 2 ? "(max-width: 720px) 94vw, 560px" : "(max-width: 720px) 94vw, 380px", eager: i < 2 })}
        </button>
        <figcaption><span class="gp-shot-tag mono">${esc(im[4] || "")}</span><span>${esc(im[1])}</span></figcaption>
      </figure>`).join("")}
    </div>
  </div>
</section>

<section class="sec gp-sec" id="download">
  <div class="wrap">
    <div class="gp-dl-box">
      <div class="gp-dl-head">
        <div>
          <p class="eyebrow">Free Windows build · v${esc(g.version)}</p>
          <h2>Download &amp; play in sixty seconds</h2>
          <p class="gp-dl-lede">Packaged as a self-contained folder build with every diorama pre-baked, music, SFX and a README. No Python setup or external dependencies needed.</p>
        </div>
        <div class="gp-dl-cta">
          <a class="gp-dl-btn gp-dl-btn-lg" href="${p.links.download}" download>
            <span class="gp-dl-ico">${ICON.download}</span>
            <span class="gp-dl-txt">
              <strong>Download ${esc(g.fileName)}</strong>
              <span class="mono">GitHub Release v${esc(g.version)} · ${esc(g.fileSize)}</span>
            </span>
          </a>
          <div class="gp-dl-sublinks mono">
            <a href="${p.links.release}" target="_blank" rel="noopener">Release notes on GitHub ${ICON.arrow}</a>
            <a href="${p.links.repo}" target="_blank" rel="noopener">Browse source code ${ICON.arrow}</a>
          </div>
        </div>
      </div>

      <ol class="gp-steps">
        ${g.steps.map(([t, d], i) => `<li>
          <span class="gp-step-n mono">Step ${i + 1}</span>
          <strong>${esc(t)}</strong>
          <p>${esc(d)}</p>
        </li>`).join("")}
      </ol>

      <div class="gp-specs-grid">
        <div class="gp-spec-card">
          <h3>System requirements</h3>
          <dl>${g.requirements.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        </div>
        <div class="gp-spec-card">
          <h3>Controls</h3>
          <dl>${g.controls.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        </div>
      </div>

      <div class="gp-hash mono">
        <span class="gp-hash-l">SHA-256</span>
        <code class="sel">${esc(g.sha256)}</code>
        <button class="copy" type="button" data-copy="${esc(g.sha256)}">Copy</button>
      </div>
    </div>
  </div>
</section>

<section class="sec gp-sec">
  <div class="wrap gp-tech">
    <details class="gp-tech-box">
      <summary>
        <span>
          <span class="eyebrow">Under the hood · Engineering &amp; rendering</span>
          <strong>Built in Python, moderngl (OpenGL 3.3 GLSL) and PySide6</strong>
        </span>
        <span class="gp-tech-toggle mono">Read architecture</span>
      </summary>
      <div class="gp-tech-body">
        <div class="gp-tech-cols">
          <div>
            <h3>Highlights</h3>
            <ul class="hl">${(p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
          </div>
          <div>
            <h3>Architecture</h3>
            ${(p.sections || []).map((s) => `<h4>${esc(s.h)}</h4><p>${esc(s.p)}</p>`).join("")}
            <p class="eyebrow" style="margin-top:20px">Tech stack</p>
            <ul class="chips">${chips(p.stack)}</ul>
          </div>
        </div>
      </div>
    </details>
  </div>
</section>

${navBar}
</article>

<dialog class="viewer gp-lightbox" id="gp-lightbox" aria-label="Infinite Pot screenshot viewer">
  <div class="viewer-in gp-lb-in">
    <div class="viewer-head">
      <div>
        <p class="viewer-t" id="gp-lb-tag"></p>
        <p class="viewer-m mono" id="gp-lb-cap"></p>
      </div>
      <div class="gp-lb-tools">
        <button type="button" class="car-btn" id="gp-lb-prev" aria-label="Previous screenshot">←</button>
        <button type="button" class="car-btn" id="gp-lb-next" aria-label="Next screenshot">→</button>
        <button type="button" class="car-btn" id="gp-lb-close" aria-label="Close">✕</button>
      </div>
    </div>
    <img id="gp-lb-img" alt="">
  </div>
</dialog>`;

  const gameLd = ld({
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: p.title,
    alternateName: p.full,
    description: `${p.tagline} ${p.summary}`,
    genre: ["Life simulation", "Business simulation", "Indie game"],
    gamePlatform: "PC (Windows)",
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "Game",
    softwareVersion: g.version,
    downloadUrl: p.links.download,
    codeRepository: p.links.repo,
    author: { "@id": PERSON_ID, "@type": "Person", name: site.fullName },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    screenshot: shots.map((im) => abs(im[0])),
    image: abs(heroShot?.[0]),
    mainEntityOfPage: site.domain + `${base}/${p.slug}`,
  });

  return layout({
    path: `${base}/${p.slug}`,
    title: p.title,
    section: base,
    body,
    jsonld: gameLd,
    ogType: "website",
    ogImage: abs(heroShot?.[0]),
    seoTitle: `${p.title} — Download Free Windows Indie Game · ${site.seoName}`,
    description: `Download ${p.title} v${g.version} (${g.fileSize} Windows ZIP) from GitHub. ${p.tagline}`,
  });
}

// ── detail ──────────────────────────────────────────────────
function detail({ base, label, item: p, list }) {
  const idx = list.indexOf(p);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx < list.length - 1 ? list[idx + 1] : null;
  if (p.page === "hrms") return hrmsPage({ base, label, item: p, prev, next, layout, esc, pic, abs, ld, chips, ICON, PERSON_ID, site });
  if (p.page === "trost") return trostPage({ base, label, item: p, prev, next, layout, esc, pic, abs, ld, chips, ICON, PERSON_ID, site });
  if (p.game) return gameDetail({ base, label, item: p, list, prev, next });
  const meta = [
    ["Type", p.type],
    ["Venue", p.venue],
    ["Published", p.published],
    ["Year", p.published ? "" : p.year],
    ["Period", p.period],
    ["Organisation", p.org],
    ["Status", p.status],
    ["Type", p.kind],
    ["Area", p.domain || p.area],
    ["Location", p.location],
    ...(p.facts || []),
  ].filter(([, v]) => v);
  const body = `
<article>
<section class="phead dhead">
  <div class="wrap">
    <nav class="crumbs mono" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="${base}">${label}</a><span>/</span><span aria-current="page">${esc(p.title)}</span></nav>
    <h1>${esc(p.title)}</h1>
    ${p.full ? `<p class="dsub">${esc(p.full)}</p>` : ""}
    <p class="phead-lede">${esc(p.tagline)}</p>
    <div class="btns">${linkRow(p.links)}</div>
  </div>
</section>
<section class="sec sec-tight">
  <div class="wrap dgrid">
    <aside class="dmeta">
      ${p.authors ? `<div class="authors"><p class="eyebrow">${p.authorsLabel || "Authors"}</p><p>${p.authors.map((a) => (a === p.me ? `<b>${esc(a)}</b>` : esc(a))).join(", ")}</p></div>` : ""}
      <dl>${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${p.stats ? `<dl class="stats">${p.stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      ${p.doi ? `<p class="doi mono">DOI <a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">${esc(p.doi)}</a></p>` : ""}
      ${p.stack?.length ? `<p class="eyebrow">Stack</p><ul class="chips">${chips(p.stack)}</ul>` : ""}
    </aside>
    <div class="dbody">
      <p class="dsum">${esc(p.summary)}</p>
      ${p.highlights?.length ? `<h2>${base === "/experience" ? "What I did" : base === "/research" ? "Key points" : "What it does"}</h2><ul class="hl">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      ${p.testimonial ? `<h2>Feedback from my manager</h2>${testimonial(p.testimonial, { full: true })}` : ""}
      ${p.certs?.length ? `<h2>Certificate</h2>${certGrid(certifications.filter((c) => p.certs.includes(c.slug)))}${certViewer}` : ""}
      ${(p.sections || []).map((s) => `<h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>`).join("")}
      ${
        p.images?.length
          ? `<div class="gallery">${p.images
              .map((im, n) => `<figure><a href="${im[0]}" target="_blank" rel="noopener" aria-label="Open full-size screenshot: ${esc(im[1])}">${pic(im, { sizes: n ? "(max-width: 720px) 92vw, 420px" : "(max-width: 720px) 92vw, 860px" })}</a><figcaption class="mono">${esc(im[1])}</figcaption></figure>`)
              .join("")}</div>`
          : ""
      }
    </div>
  </div>
</section>
${
  list.length > 1
    ? `<nav class="pn wrap" aria-label="More ${label.toLowerCase()}">
  ${prev ? `<a href="${base}/${prev.slug}"><span class="mono">← Previous</span><b>${esc(prev.title)}</b></a>` : "<span></span>"}
  ${next ? `<a href="${base}/${next.slug}" class="pn-next"><span class="mono">Next →</span><b>${esc(next.title)}</b></a>` : ""}
</nav>`
    : ""
}
</article>`;
  const kindLd =
    base === "/research"
      ? p.type === "Patent application"
        ? { "@type": "CreativeWork", additionalType: "https://schema.org/Patent", name: p.full, identifier: "IN " + (p.facts?.find(([k]) => k === "Application no.")?.[1] || ""), datePublished: "2026-09-04", publisher: { "@type": "Organization", name: "Indian Patent Office" } }
        : { "@type": "ScholarlyArticle", headline: p.full, name: p.full, datePublished: isoD(p.published), isPartOf: { "@type": "Periodical", name: p.venueShort }, sameAs: p.links?.paper, identifier: p.doi ? { "@type": "PropertyValue", propertyID: "DOI", value: p.doi } : undefined }
      : base === "/projects"
        ? { "@type": p.links?.repo ? "SoftwareSourceCode" : "CreativeWork", name: p.title, alternativeName: p.full, codeRepository: p.links?.repo, url: p.links?.live || undefined, programmingLanguage: p.stack?.slice(0, 4), dateCreated: p.year }
        : { "@type": "WebPage", name: `${p.title}, ${p.org}` };
  const detailLd = ld({
    "@context": "https://schema.org",
    ...kindLd,
    description: p.summary,
    author: base === "/experience" ? undefined : (p.authors || ["Porchezhian R"]).map((a) => (a === p.me || a === "Porchezhian R" ? { "@id": PERSON_ID, "@type": "Person", name: site.fullName } : { "@type": "Person", name: a })),
    image: abs(p.images?.[0]?.[0]),
    mainEntityOfPage: site.domain + `${base}/${p.slug}`,
  });
  const label2 = base === "/research" ? (p.venueShort ? `${p.venueShort}` : "Research") : base === "/projects" ? p.domain?.split(" · ")[0] : p.org?.split(" (")[0];
  return layout({
    path: `${base}/${p.slug}`, title: p.title, section: base, body, jsonld: detailLd, ogType: "article",
    seoTitle: `${p.title}${label2 ? ` (${label2})` : ""} · ${site.seoName}`,
    description: `${p.tagline} ${p.summary}`,
  });
}

// ── about (placeholder until written) ───────────────────────
function about() {
  const body = `
<section class="phead">
  <div class="wrap">
    <p class="eyebrow">About</p>
    <h1>Hi, I'm ${esc(site.name)}.</h1>
    <p class="phead-lede">Final-year Computer Science student at VIT Chennai. I like projects that are fun to build and useful once they're done, and I keep them all on GitHub.</p>
  </div>
</section>
<section class="sec sec-tight">
  <div class="wrap about">
    <!-- TODO(Porchezhian): write your story here. Suggested blocks below. -->
    <div class="about-grid">
      <a class="cv-card" href="${resume.href}" target="_blank" rel="noopener">
        <span class="eyebrow">Résumé · updated ${esc(resume.updated)}</span>
        <span class="cv-card-t">Software Development Engineer</span>
        <span class="cv-card-d">B.Tech CSE (final year), VIT Chennai · two pages, PDF</span>
        <span class="sl-go">Open résumé ${ICON.arrow}</span>
      </a>
      <div class="skills">
        <h2>Skills</h2>
        <dl>${skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd><ul class="chips">${chips(v)}</ul></dd></div>`).join("")}</dl>
      </div>
    </div>
    <div class="soon">
      <p class="eyebrow">Being written</p>
      <p>The longer version of this page is on its way: how I got into building things, what I'm learning now and what I want to work on next.</p>
      <p>Until then, the work says most of it. Start with <a href="/projects">projects</a> or <a href="/research">research</a>.</p>
    </div>
  </div>
</section>`;
  return layout({ path: "/about", title: "About", seoTitle: "About Porchezhian R: Skills, Résumé & Background", description: `About Porchezhian R (Porchezhian Ramkumar), final-year CSE student at VIT Chennai: skills across Python, TypeScript, React, FastAPI, RAG and AWS, plus résumé and background.`, body, section: "/about", jsonld: ld({ "@context": "https://schema.org", "@type": "AboutPage", url: site.domain + "/about", mainEntity: { "@id": PERSON_ID } }) });
}

function notFound() {
  const body = `<section class="phead nf"><div class="wrap"><p class="eyebrow mono">404</p><h1>Nothing here.</h1><p class="phead-lede">That page doesn't exist, or it moved. <a href="/">Go home</a> or browse <a href="/projects">projects</a>.</p></div></section>`;
  return layout({ path: "/404", title: "Not found", description: "Page not found.", body, noindex: true });
}

// ── write ───────────────────────────────────────────────────
const write = (file, html) => {
  const f = `${OUT}/${file}`;
  mkdirSync(f.split("/").slice(0, -1).join("/"), { recursive: true });
  writeFileSync(f, html);
};

write("index.html", home());
write("about.html", about());
write("404.html", notFound());

write("projects.html", hub({
  path: "/projects",
  title: "Projects",
  seoTitle: "Projects: AI, Full-Stack & Systems Engineering · Porchezhian R",
  description: `${projects.length} projects by Porchezhian R: AI research agents, offline-first web apps, ML + operations research, an RTOS emulator in C, browser extensions and more, with live demos and source.`,
  intro: "Products, tools and experiments. Live ones run on porchezhian.in subdomains or Vercel; the source for nearly all of them is on GitHub.",
  items: projects,
  row: indexRow("/projects", (p) => p.year),
}));
write("research.html", hub({
  path: "/research",
  title: "Research",
  seoTitle: "Research: Publications & Patent · Porchezhian R",
  description: "Peer-reviewed research by Porchezhian R (VIT Chennai): steganography in procedural normal maps (Scientific Reports, IEEE I5CPS), NoSQL query cost modelling (IEEE Access) and a smart-parking patent.",
  intro: "A published patent and three peer-reviewed papers from my undergraduate research at VIT Chennai: information hiding in procedurally generated 3D textures, query cost modelling for NoSQL databases, and smart parking.",
  items: research,
  row: indexRow("/research", (p) => `${p.venueShort} · ${p.year}`),
}));
write("experience.html", hub({
  path: "/experience",
  title: "Experience",
  seoTitle: "Experience & Certificates · Porchezhian R",
  description: "Porchezhian R's internships (AdSmash GTM engineering, BSERC Def-Space, Rashmi Tours), NASA HERC 2026 6th place, leadership, education at VIT Chennai and certificates.",
  intro: "Internships, client work, competitions, leadership and education.",
  items: exp,
  row: indexRow("/experience", (p) => `${p.kind} · ${p.period}`),
  extra: certSection(),
}));

for (const p of projects) write(`projects/${p.slug}.html`, detail({ base: "/projects", label: "Projects", item: p, list: projects }));
for (const p of research) write(`research/${p.slug}.html`, detail({ base: "/research", label: "Research", item: p, list: research }));
for (const p of exp) write(`experience/${p.slug}.html`, detail({ base: "/experience", label: "Experience", item: p, list: exp }));

const today = new Date().toISOString().slice(0, 10);
const prio = (p) => (p === "/" ? "1.0" : ["/research", "/projects", "/experience"].includes(p) ? "0.9" : p === "/about" ? "0.8" : "0.7");
const freq = (p) => (p === "/" ? "weekly" : ["/research", "/projects", "/experience"].includes(p) ? "weekly" : "monthly");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages
  .map((p) => `  <url><loc>${site.domain}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod><changefreq>${freq(p)}</changefreq><priority>${prio(p)}</priority>${p === "/" ? `<image:image><image:loc>${site.domain}/images/porchezhian.png</image:loc></image:image>` : ""}</url>`)
  .join("\n")}
</urlset>
`);
// AI search and assistant crawlers are welcome: being quoted is the point.
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Bingbot", "DuckAssistBot", "meta-externalagent", "Amazonbot", "CCBot"];
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /404\n\n${aiBots.map((b) => `User-agent: ${b}`).join("\n")}\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);

// llms.txt (llmstxt.org) + llms-full.txt: plain Markdown for AI assistants.
const mdEntry = (base) => (p) => `- [${p.title}](${site.domain}/${base}/${p.slug}): ${p.tagline}`;
write("llms.txt", `# ${site.seoName} (${site.fullName})

> ${site.description}

${faqs()[0][1]}

Contact: ${site.email} · Résumé: ${site.domain}${resume.href} · GitHub: ${site.links.github} · LinkedIn: ${site.links.linkedin}

## Research
${research.map(mdEntry("research")).join("\n")}

## Experience
${exp.map(mdEntry("experience")).join("\n")}

## Projects
${projects.map(mdEntry("projects")).join("\n")}

## Optional
- [Full text of this site](${site.domain}/llms-full.txt): every entry with summary, highlights and facts
- [About](${site.domain}/about): skills and résumé
`);
const mdFull = (base) => (p) => {
  const meta = [["Type", p.type || p.kind], ["Venue", p.venue], ["Published", p.published], ["Organisation", p.org], ["Period", p.period], ["Area", p.domain || p.area], ["Status", p.status], ["DOI", p.doi], ["Authors", p.authors?.join(", ")], ["Live", p.links?.live], ["Download", p.links?.download], ["Source", p.links?.repo], ["Stack", p.stack?.join(", ")], ...(p.facts || []), ...(p.stats || [])].filter(([, v]) => v);
  return `### ${p.full && base === "research" ? p.full : p.title}
URL: ${site.domain}/${base}/${p.slug}
${meta.map(([k, v]) => `- ${k}: ${v}`).join("\n")}

${p.summary || p.tagline}
${p.highlights?.length ? "\n" + p.highlights.map((h) => `- ${h}`).join("\n") + "\n" : ""}${(p.sections || []).map((s) => `\n**${s.h}.** ${s.p}\n`).join("")}${p.testimonial ? `\n> “${p.testimonial.quote}” (${p.testimonial.by}, ${p.testimonial.role})\n` : ""}`;
};
write("llms-full.txt", `# ${site.seoName} (${site.fullName})

> ${site.description}

## Quick answers
${faqs().map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}

## Skills
${skills.map(([k, v]) => `- ${k}: ${v.join(", ")}`).join("\n")}

## Research
${research.map(mdFull("research")).join("\n")}
## Experience
${exp.map(mdFull("experience")).join("\n")}
## Projects
${projects.map(mdFull("projects")).join("\n")}
## Certificates
${certifications.map((c) => `- ${c.title} (${[c.issuer, c.date].filter(Boolean).join(", ")})`).join("\n")}
`);

console.log(`Built ${pages.length} pages → ${OUT}/`);
