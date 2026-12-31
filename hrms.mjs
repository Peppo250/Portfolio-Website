// The page of HRMS: what it is, where to try it, the installers and how to connect an assistant.
// Its look is in public/assets/hrms.css, on top of the site's own style.css.
// Facts, versions and hashes live in content.mjs; the copy that belongs to the layout lives here.

export function hrmsPage({ base, label, item: p, prev, next, layout, esc, pic, abs, ld, chips, ICON, PERSON_ID, site }) {
  const a = p.app;
  const shot = (name) => p.images.find(([src]) => src.endsWith(`hrms-${name}.webp`));
  const steps = (list) => `<ol class="hr-steps">${list.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const hash = (d) => `<div class="hr-hash"><span class="mono">SHA-256</span><code class="sel">${d.sha256}</code><button class="copy" type="button" data-copy="${d.sha256}">Copy</button></div>`;
  const code = (text) => `<div class="hr-code"><pre tabindex="0"><code>${text.includes("\n") ? esc(text) : text.split(" ").map((w) => `<span>${esc(w)}</span>`).join(" ")}</code></pre><button class="copy" type="button" data-copy="${esc(text)}">Copy</button></div>`;
  const row = (name, kicker, title, text, points, phone) => `
    <div class="hr-row">
      <div class="hr-row-text">
        <p class="eyebrow">${kicker}</p>
        <h3>${title}</h3>
        <p>${text}</p>
        <ul>${points.map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
      <figure class="hr-shot${phone ? " hr-pair" : ""}">${pic(shot(name), { sizes: "(max-width: 900px) 92vw, 680px" })}${phone ? `<span class="hr-phone">${pic(shot(phone))}</span>` : ""}</figure>
    </div>`;

  const address = "https://hrms.porchezhian.in/mcp";
  const gemini = JSON.stringify({ mcpServers: { hrms: { httpUrl: address, oauth: { enabled: true, clientId: "28fgg0qbia6cl6d0lna51n6im2", redirectUri: "http://localhost:7777/oauth/callback" } } } }, null, 2);

  const body = `
<article class="hr">
<section class="gp-hero hr-hero">
  <div class="wrap">
    <nav class="crumbs mono gp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="${base}">${label}</a><span>/</span><span aria-current="page">${esc(p.title)}</span></nav>
    <div class="hr-hero-grid">
      <div class="gp-hero-copy">
        <h1 class="gp-title">${esc(p.title)}</h1>
        <p class="gp-sub">From the shift to the payslip, in one system.</p>
        <p class="gp-summary">Attendance, leave, payroll, hiring, learning, expenses and a helpdesk, made for India first. It runs in the browser, on Windows and on Android, in English, Hindi and Tamil.</p>
        <div class="gp-actions">
          <a class="gp-dl-btn" href="${a.try}" target="_blank" rel="noopener"><span class="gp-dl-txt"><strong>Try it with a sample sign-in</strong><span class="mono">hrms.porchezhian.in/try</span></span>${ICON.arrow}</a>
          <a class="gp-btn-ghost" href="#download">${ICON.download}Windows and Android</a>
        </div>
        <p class="hr-fine">The company is invented, the people are made up and the money is simulated. The server stops at 21:00 India time and is started again by hand, so it may be offline at night.</p>
      </div>
      <div class="hr-stage">
        <figure class="hr-window">${pic(shot("home"), { sizes: "(max-width: 900px) 92vw, 720px", eager: true })}</figure>
        <figure class="hr-phone">${pic(shot("phone"), { eager: true })}</figure>
      </div>
    </div>
  </div>
</section>

<section class="gp-band" aria-label="In numbers">
  <div class="wrap"><dl class="hr-stats">${p.stats.map(([k, v]) => `<div><dd>${esc(v)}</dd><dt>${esc(k)}</dt></div>`).join("")}</dl></div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="hr-head"><h2>A working day, start to finish</h2></div>
    ${row("shifts", "Time", "Everybody knows when they work", "People see their next four weeks, apply for open shifts and swap with a colleague. Check-in takes one press.", ["Shifts, attendance, timesheets and overtime", "Leave with balances, holidays and approvals", "A forgotten check-in is corrected by request, never silently"])}
    ${row("payroll", "Pay", "Payroll in steps that can be checked", "A run takes over attendance and pay as they stand, calculates, and waits for a second person. Whoever prepares a run cannot approve it.", ["Payslips, tax declarations, advances and final settlement", "Statutory rules for India, each with a start date", "Payments go to a practice bank, never to a real one"], "payslip")}
    ${row("people", "People", "One record from joining to leaving", "Headcount, teams, job changes, probation, documents and last days sit in one place, and every role sees only its own part.", ["Employee records with their full history", "Onboarding, goals, reviews and learning", "An audit log of who did what and when"])}
    <div class="hr-hiring">
      <div><p class="eyebrow">Hiring</p><h3>Candidates move from step to step</h3><p>Open positions, a careers page, interviews and offers, with approval before anything is published.</p></div>
      <figure class="hr-shot">${pic(shot("hiring"), { sizes: "(max-width: 1200px) 92vw, 1100px" })}</figure>
    </div>
    <p class="hr-more">Also inside: expenses, benefits, company equipment, helpdesk, surveys, news and reports.</p>
  </div>
</section>

<section class="sec" id="download">
  <div class="wrap">
    <div class="hr-head">
      <h2>Get it</h2>
      <p>Start in the browser; there is nothing to install. The programs are version ${esc(a.version)} and open the same demo. There is no download for iPhone or Mac.</p>
    </div>
    <div class="hr-get">
      <section class="hr-card hr-card-web">
        <div><h3>In the browser</h3>
        <p>The sample page lists invented people, from employee to payroll, with everything you need to sign in as one of them.</p></div>
        <a class="btn btn-pop" href="${a.try}" target="_blank" rel="noopener">Open the sample sign-ins${ICON.arrow}</a>
        <p class="hr-card-note">Everybody shares this demo. Others can see what you type, so please enter nothing real.</p>
      </section>
      <section class="hr-card">
        <h3>Windows</h3>
        <p class="hr-card-meta mono">${esc(a.version)} · ${esc(a.windows.size)} · 64-bit</p>
        <a class="btn btn-pop" href="${a.windows.file}" download>${ICON.download}Download for Windows</a>
        ${steps(["Open the downloaded file. It installs for you alone and needs no administrator.", "The installer is not signed with a certificate, so Windows may say “Windows protected your PC”. Choose <b>More info</b>, then <b>Run anyway</b>.", "Start HRMS and press <b>Sign in</b>. The address is already set."])}
        ${hash(a.windows)}
      </section>
      <section class="hr-card">
        <h3>Android</h3>
        <p class="hr-card-meta mono">${esc(a.version)} · ${esc(a.android.size)} · Android 9 or newer, 64-bit ARM</p>
        <a class="btn btn-pop" href="${a.android.file}" download>${ICON.download}Download for Android</a>
        ${steps(["Open the downloaded file on your phone.", "The app does not come from the Play Store, so Android asks whether your browser may install apps. Allow it for this one, and switch it off again afterwards.", "Open HRMS and press <b>Sign in</b>. The address is already set."])}
        ${hash(a.android)}
      </section>
    </div>
    <details class="hr-check">
      <summary>Check a download before you open it</summary>
      <p>The result has to match the SHA-256 shown above. In PowerShell, in the folder with the file:</p>
      ${code(`Get-FileHash .\\${a.windows.file.split("/").at(-1)}`)}
    </details>
    ${a.handbook ? `<p class="hr-book"><a class="btn" href="${a.handbook.file}">${ICON.download}Handbook (PDF, ${esc(a.handbook.size)})</a> <span>Edition of ${esc(a.handbook.edition)}</span></p>` : ""}
  </div>
</section>

<section class="sec" id="assistants">
  <div class="wrap">
    <div class="hr-head">
      <h2>Ask Claude, ChatGPT or Gemini</h2>
      <p>HRMS has an MCP server. An assistant signs in as you, sees only what your role allows, and shows you each change before it sends anything.</p>
    </div>
    <p class="hr-notice"><b>Works with the public demo.</b> Sign in as one of the invented people, for example Frank, with the details from <a href="https://hrms.porchezhian.in/try">the page for trying it</a>. The server rests from 21:00 until the morning, India time.</p>
    <div class="hr-mcp">
      <div>
        <figure class="hr-shot">${pic(shot("assistant"), { sizes: "(max-width: 900px) 92vw, 560px" })}<figcaption>Asking for a day off in Claude Code, on a local installation.</figcaption></figure>
        <h3>Before you connect</h3>
        ${steps(["Choose your assistant here and copy its line or address.", "A browser opens. Sign in to HRMS as one of the invented people.", "Ask something, for example: <b>Can I take next Friday off?</b> No password or secret goes into the assistant."])}
        <h3>What stays in HRMS</h3>
        <p>Payments, setting what somebody earns, approving payroll, roles, bank details and file exports are done only in the application. The assistant says so and gives you the link. The company behind your assistant does receive what it reads for you.</p>
      </div>
      <div class="hr-clients">
        <p class="hr-clients-lede">Tried live with the client of Claude Code. The others are set up but not tried yet.</p>
        <details open>
          <summary>Claude Code</summary>
          ${code(`claude mcp add --transport http --client-id 732vrmrds0d7q7m0raoedgc9ba --callback-port 4567 hrms ${address}`)}
          <p>Then type <code>/mcp</code> in Claude Code, choose <b>hrms</b> and sign in.</p>
        </details>
        <details>
          <summary>Claude on the web, desktop or phone</summary>
          <p>Open <b>Settings, Connectors</b> and add a custom connector with this address:</p>
          ${code(address)}
          <p>In the advanced settings, enter the client ID <code>6i5b78c6p6tg6jljbotd8qp3j2</code> and leave the secret empty.</p>
        </details>
        <details>
          <summary>ChatGPT</summary>
          <p>Switch on developer mode, create a connector with the address below and choose OAuth.</p>
          ${code(address)}
          <p>The client ID is <code>38sr1lojno94rih7jfum5atbi2</code>, without a secret.</p>
        </details>
        <details>
          <summary>Gemini CLI</summary>
          <p>Add this to <code>~/.gemini/settings.json</code>:</p>
          ${code(gemini)}
          <p>Then type <code>/mcp auth hrms</code> and sign in.</p>
        </details>
        <p class="hr-clients-lede">To disconnect, remove the connector and end its session under <b>My account, Active sessions</b>.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap hr-built">
    <div>
      <h2>How it is built</h2>
      <p>Ten services in TypeScript, each the only one that writes to its own PostgreSQL database. They tell each other what happened through events that may arrive twice without harm. The web application is React; the Windows and Android programs are Rust with Tauri.</p>
      <p>Every service checks for itself which organisation a request belongs to and what the person may do. The demo runs on one small AWS server in Mumbai.</p>
      <ul class="chips">${chips(p.stack)}</ul>
    </div>
    <div class="hr-honest">
      <h2>What it is not</h2>
      <ul>
        <li>It is not in production, and no real company uses it.</li>
        <li>The payroll and tax rules are written from public sources. No professional has reviewed them.</li>
        <li>Hindi and Tamil cover the pages for employees, managers and applicants. No native reader has checked them yet.</li>
      </ul>
    </div>
  </div>
</section>

<nav class="pn wrap" aria-label="More ${label.toLowerCase()}">
  ${prev ? `<a href="${base}/${prev.slug}"><span class="mono">← Previous</span><b>${esc(prev.title)}</b></a>` : "<span></span>"}
  ${next ? `<a href="${base}/${next.slug}" class="pn-next"><span class="mono">Next →</span><b>${esc(next.title)}</b></a>` : ""}
</nav>
</article>`;

  return layout({
    path: `${base}/${p.slug}`,
    title: p.title,
    section: base,
    body,
    ogImage: `${site.domain}/images/projects/hrms-og.jpg`,
    seoTitle: `HRMS: attendance, leave and payroll for India · ${site.seoName}`,
    description: "An HR system to try with sample sign-ins: attendance, leave, payroll and hiring, on the web, Windows and Android. Invented company, simulated money.",
    head: `<link rel="stylesheet" href="/assets/hrms.css">`,
    jsonld: ld({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: p.title,
      alternateName: p.full,
      description: p.summary,
      url: p.links.live,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Windows, Android 9 or newer",
      softwareVersion: a.version,
      downloadUrl: [abs(a.windows.file), abs(a.android.file)],
      inLanguage: ["en", "hi", "ta"],
      author: { "@id": PERSON_ID, "@type": "Person", name: site.fullName },
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      screenshot: p.images.map((im) => abs(im[0])),
      image: abs(p.images[0][0]),
      mainEntityOfPage: site.domain + `${base}/${p.slug}`,
    }),
  });
}
