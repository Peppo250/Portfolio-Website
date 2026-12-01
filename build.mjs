// Static site generator for porchezhian.in. No dependencies.
// Usage: node build.mjs  → writes ./dist (Vercel serves it with cleanUrls).
import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync } from "node:fs";
import { site, projects, research, experience, updates, certifications, skills, resume } from "./content.mjs";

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
};

// ── layout ──────────────────────────────────────────────────
function layout({ path, title, description, body, section = "", jsonld = "", scripts = "" }) {
  const url = site.domain + (path === "/" ? "" : path);
  const fullTitle = path === "/" ? `${site.name} · ${site.role}` : `${title} · ${site.name}`;
  const nav = [
    ["/research", "Research"],
    ["/projects", "Projects"],
    ["/experience", "Experience"],
    ["/about", "About"],
  ]
    .map(([h, l]) => `<a href="${h}"${section === h ? ' aria-current="page"' : ""}>${l}</a>`)
    .join("");
  pages.push(path);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#EEF0F4" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0C0D14" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Hanken+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/style.css">
<script>try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
${jsonld}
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

const chips = (arr, cls = "chip") => (arr || []).map((s) => `<li class="${cls}">${esc(s)}</li>`).join("");

const linkRow = (links = {}) =>
  [
    links.live && `<a class="btn btn-live" href="${links.live}" target="_blank" rel="noopener"><span class="pulse"></span>${esc(host(links.live))}${ICON.arrow}</a>`,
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
      const label = k.endsWith("-01") || k === months[0] ? `${short(k)} ’${k.slice(2, 4)}` : short(k)[0];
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
  ${i === 0 && img ? `<div class="fcard-shot"><img src="${img[0]}" alt="${esc(img[1])}" loading="lazy" onerror="this.parentNode.remove()"></div>` : ""}
</article>`;
}

function certCard(c) {
  const img = c.slug ? `/certificates/${c.slug}-thumb.jpg` : "";
  const full = c.slug ? `/certificates/${c.slug}.jpg` : "";
  const orig = c.slug && c.pdf ? `/certificates/${c.slug}.pdf` : "";
  const body = `<span class="cert-body"><span class="cert-n">${esc(c.title)}</span><span class="cert-by mono">${esc([c.issuer, c.date].filter(Boolean).join(" · "))}</span></span>`;
  if (!img) return `<li class="cert cert-noimg"><div class="cert-card">${body}</div></li>`;
  return `<li class="cert"><button type="button" class="cert-card" data-cert-full="${full}" data-cert-pdf="${orig}" data-cert-verify="${c.verify || ""}" data-cert-title="${esc(c.title)}" data-cert-meta="${esc([c.issuer, c.date].filter(Boolean).join(" · "))}">
    <span class="cert-thumb"><img src="${img}" alt="${esc(c.title)} certificate" loading="lazy" width="640" height="460"></span>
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
  const stat = p.stats?.[0];
  const big =
    r.base === "research" ? p.venueShort : r.base === "experience" ? (stat ? stat[1] : p.org.split(" (")[0].split(" · ")[0]) : stat ? stat[1] : p.title;
  const small = r.base === "research" ? p.type : stat ? stat[0] : p.domain;
  const visual = img
    ? `<div class="sl-vis sl-img"><img src="${img[0]}" alt="${esc(img[1])}" loading="lazy" onerror="this.parentNode.classList.replace('sl-img','sl-art');this.remove()"><span class="sl-big">${esc(p.title)}</span></div>`
    : `<div class="sl-vis sl-art" style="--h:${(i * 47) % 360}"><span class="sl-small mono">${esc(small || "")}</span><span class="sl-big">${esc(big)}</span></div>`;
  return `<li class="slide" aria-roledescription="slide" aria-label="${i + 1} of ${updates.length}">
  <a class="sl" href="${r.href}">
    ${visual}
    <span class="sl-body">
      <span class="sl-meta mono"><span class="sl-kind sl-k-${esc(u.kind.toLowerCase())}">${esc(u.kind)}</span>${esc(u.date)}</span>
      <span class="sl-t">${esc(p.title)}</span>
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
      <p class="hero-eye mono"><span class="pulse"></span>Open to opportunities · ${esc(site.location)}</p>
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
        <img src="/images/porchezhian.png" alt="Portrait of ${esc(site.name)}" width="413" height="531" fetchpriority="high" onerror="this.closest('.hero-portrait').classList.add('no-photo')">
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

<section class="sec">
  <div class="wrap">
    <div class="sec-head"><h2>Shipping log</h2><a class="more" href="${site.links.github}" target="_blank" rel="noopener">GitHub ${ICON.arrow}</a></div>
    ${activityStrip()}
  </div>
</section>`;
  const jsonld = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.domain,
    image: `${site.domain}/images/porchezhian.png`,
    email: `mailto:${site.email}`,
    alumniOf: "Vellore Institute of Technology, Chennai",
    sameAs: Object.values(site.links),
  })}</script>`;
  return layout({ path: "/", title: site.name, description: site.tagline, body, jsonld, scripts: '<script src="/assets/hero.js" defer></script>' });
}

// ── hubs ────────────────────────────────────────────────────
function hub({ path, title, intro, items, row, extra = "" }) {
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
  return layout({ path, title, description: intro, body, section: path });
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

// ── detail ──────────────────────────────────────────────────
function detail({ base, label, item: p, list }) {
  const idx = list.indexOf(p);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx < list.length - 1 ? list[idx + 1] : null;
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
              .map(([src, cap]) => `<figure><img src="${src}" alt="${esc(cap)}" loading="lazy" onerror="this.parentNode.remove()"><figcaption class="mono">${esc(cap)}</figcaption></figure>`)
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
  return layout({ path: `${base}/${p.slug}`, title: p.title, description: p.tagline, body, section: base });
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
  return layout({ path: "/about", title: "About", description: `About ${site.name}.`, body, section: "/about" });
}

function notFound() {
  const body = `<section class="phead nf"><div class="wrap"><p class="eyebrow mono">404</p><h1>Nothing here.</h1><p class="phead-lede">That page doesn't exist, or it moved. <a href="/">Go home</a> or browse <a href="/projects">projects</a>.</p></div></section>`;
  return layout({ path: "/404", title: "Not found", description: "Page not found.", body });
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
  intro: "Products, tools and experiments. Live ones run on porchezhian.in subdomains or Vercel; the source for every one is on GitHub.",
  items: projects,
  row: indexRow("/projects", (p) => p.year),
}));
write("research.html", hub({
  path: "/research",
  title: "Research",
  intro: "A published patent and three peer-reviewed papers from my undergraduate research at VIT Chennai: information hiding in procedurally generated 3D textures, query cost modelling for NoSQL databases, and smart parking.",
  items: research,
  row: indexRow("/research", (p) => `${p.venueShort} · ${p.year}`),
}));
write("experience.html", hub({
  path: "/experience",
  title: "Experience",
  intro: "Internships, client work, competitions, leadership and education.",
  items: exp,
  row: indexRow("/experience", (p) => `${p.kind} · ${p.period}`),
  extra: certSection(),
}));

for (const p of projects) write(`projects/${p.slug}.html`, detail({ base: "/projects", label: "Projects", item: p, list: projects }));
for (const p of research) write(`research/${p.slug}.html`, detail({ base: "/research", label: "Research", item: p, list: research }));
for (const p of exp) write(`experience/${p.slug}.html`, detail({ base: "/experience", label: "Experience", item: p, list: exp }));

const today = new Date().toISOString().slice(0, 10);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => p !== "/404").map((p) => `  <url><loc>${site.domain}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages → ${OUT}/`);
