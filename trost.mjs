// The page of "AOT: Trost District Arc": a descent from the top of the wall to the breach.
// It has a look of its own (public/assets/trost.css) and a small swing game (public/assets/trost.js).
// Facts and figures live in content.mjs; the copy that belongs to the layout lives here.

// A row of roofs along the top edge of a section, in that section's colour. Same seed, same street.
function roofs(seed) {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const W = 1600, H = 120;
  let x = 0, d = `M0 ${H}`;
  while (x < W) {
    const tower = rnd() < 0.13;
    const w = tower ? 34 + rnd() * 16 : 62 + rnd() * 74;
    const wall = tower ? 40 - rnd() * 12 : 86 - rnd() * 22;
    const peak = tower ? wall - 26 : wall - 20 - rnd() * 16;
    const eave = tower ? 5 : 4;
    const f = (n) => n.toFixed(1);
    if (!tower && rnd() < 0.55) {
      // Eaves to the street: a long roof with a chimney.
      const c = x + w * (0.25 + rnd() * 0.4);
      d += `L${f(x)} ${f(wall)}L${f(x - eave)} ${f(wall)}L${f(x + 9)} ${f(peak)}L${f(c)} ${f(peak)}V${f(peak - 11)}h8V${f(peak)}L${f(x + w - 9)} ${f(peak)}L${f(x + w + eave)} ${f(wall)}L${f(x + w)} ${f(wall)}`;
    } else {
      d += `L${f(x)} ${f(wall)}L${f(x - eave)} ${f(wall)}L${f(x + w / 2)} ${f(peak)}L${f(x + w + eave)} ${f(wall)}L${f(x + w)} ${f(wall)}`;
    }
    x += w;
  }
  return `<svg class="tr-roofs" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="${d}L${W} ${H}Z"/></svg>`;
}

export function trostPage({ base, label, item: p, prev, next, layout, esc, pic, abs, ld, chips, ICON, PERSON_ID, site }) {
  const g = p.game;
  const shot = (name) => p.images.find(([src]) => src.endsWith(`trost-${name}.webp`));
  const alt = (metres, text) => `<p class="tr-alt"><b>${metres}</b> m <span>${text}</span></p>`;
  const button = (cls = "") => `<a class="tr-get ${cls}" href="${p.links.download}" download>
      ${ICON.download}<span><strong>Download for Windows</strong><small>${esc(g.fileSize)} zip, free, version ${esc(g.version)}</small></span></a>`;
  const keys = (rows) => `<dl class="tr-keys">${rows.map(([k, v]) => `<div><dt>${k.split(" + ").map((x) => `<kbd>${esc(x)}</kbd>`).join(" ")}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;

  const body = `
<article class="tr">
<div class="tr-meter" aria-hidden="true"><i class="tr-cable"></i><b class="tr-me"><span id="tr-metres">50</span> m</b></div>

<section class="tr-wall" data-alt="50">
  <div class="tr-bg">${pic(shot("wall"), { sizes: "100vw", eager: true })}</div>
  <div class="wrap tr-wall-in">
    <nav class="tr-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="${base}">${label}</a> / <span aria-current="page">${esc(p.title)}</span></nav>
    <h1><span class="tr-aot">AOT</span><span class="tr-name">Trost District Arc</span></h1>
    <p class="tr-lede">Cross a walled city on gas-driven cables. Go for the nape. Keep the Attack Titan standing long enough to plug the hole in the wall.</p>
    <div class="tr-cta">${button()}<a class="tr-more" href="#swing">Try the swing first</a></div>
    <p class="tr-small">Unofficial fan game. Windows 10 and 11.</p>
  </div>
</section>

<section class="tr-sec tr-cloud" data-alt="34" id="swing">
  ${roofs(3)}
  <div class="wrap">
    <div class="tr-two">
      <div>
        ${alt(34, "above the roofs")}
        <h2>Speed comes from the arc</h2>
      </div>
      <div class="tr-text">
        <p>Hold Space and a cable bites into the nearest tower. You climb, hang for a moment, then swing through. The faster you arrive, the less height the next throw gives you, so a good route is a matter of rhythm.</p>
        <p>In the air, W A S D fires the gas jets and shoves you sideways. Hold Shift and Stefan strings the cables together by himself while you steer.</p>
      </div>
    </div>
    <figure class="tr-toy">
      <canvas id="tr-toy" width="1200" height="500" tabindex="0" role="img" aria-label="A small swing game: hold to hook onto the next tower, let go to fly. Pass a giant's glowing nape to fell it."></canvas>
      <figcaption>
        <span id="tr-hint">Press and hold to hook on, let go to fly. Space works too, once you have clicked the picture.</span>
        <span class="tr-score"><b id="tr-far">0</b> m <b id="tr-cut">0</b> felled</span>
      </figcaption>
    </figure>
  </div>
  <figure class="tr-bleed">${pic(shot("flight"), { sizes: "100vw" })}<figcaption class="wrap">The same thing in the game, over the market square.</figcaption></figure>
</section>

<section class="tr-sec tr-cape" data-alt="13">
  ${roofs(11)}
  <div class="wrap tr-nape">
    <div>
      ${alt(13, "the nape of a big one")}
      <h2>Only the nape kills</h2>
      <p>Cutting anything else does not kill, but it buys time. Hold the right mouse button to slow the world for up to five seconds, pick a spot, and click to fly in.</p>
      <ul class="tr-parts">
        <li><b>Nape</b> The one fatal place. A full charge does three times the damage of a quick cut.</li>
        <li><b>Legs</b> Cut one and it slows and turns badly. Cut both and it is down.</li>
        <li><b>Arms</b> Weaker grabs, weaker blows, and the way to free someone who has been caught.</li>
      </ul>
    </div>
    <figure>${pic(shot("nape"), { sizes: "(max-width: 900px) 100vw, 620px" })}</figure>
  </div>
  <div class="wrap tr-temper">
    <h3>Each one rolls a temper when it wakes</h3>
    <dl>
      <div><dt>Brute</dt><dd>Walks straight in and slams. Pain enrages it.</dd></div>
      <div><dt>Glutton</dt><dd>Grabs. Prefers the hurt and those on foot.</dd></div>
      <div><dt>Stalker</dt><dd>Circles and comes from the side.</dd></div>
      <div><dt>Warder</dt><dd>Wary. Holds its ground.</dd></div>
      <div><dt>Skittish</dt><dd>Runs from pain, then comes back.</dd></div>
    </dl>
    <p>Abnormals follow no such rules. They rush, freeze, bound and spring aside, and now and then one covers its nape with a hand.</p>
  </div>
  <figure class="tr-bleed">${pic(shot("street"), { sizes: "100vw" })}</figure>
</section>

<section class="tr-sec tr-stone" data-alt="2">
  ${roofs(23)}
  <div class="wrap tr-mission">
    <div>
      ${alt(2, "on the street")}
      <h2>Three kilometres with a very large friend</h2>
      <ol>
        <li><b>Meet him</b> by the wall near the fort.</li>
        <li><b>Walk him 1.4 km</b> to the boulder while giants come at him from the side streets.</li>
        <li><b>Cover him 1.6 km</b> as he carries it to the breach. Now they come in through the hole as well.</li>
        <li><b>See it shut.</b> Then you are him, and whatever is still inside is yours.</li>
      </ol>
      <p>On the way, people trapped under rubble call for help, and nests of giants sit in the thickest smoke. You decide who waits.</p>
    </div>
    <figure class="tr-map">
      ${pic(shot("map"), { sizes: "(max-width: 900px) 100vw, 640px" })}
      <svg viewBox="0 0 1000 860" aria-hidden="true">
        <path id="tr-route" pathLength="1" d="${g.route}"/>
        ${g.places.map(([x, y, name, side]) => `<g transform="translate(${x} ${y})"><circle r="11"/><text x="${side === "left" ? -22 : 22}" y="9" text-anchor="${side === "left" ? "end" : "start"}">${esc(name)}</text></g>`).join("")}
      </svg>
      <figcaption>The game's own map, with the real route: ${g.town}.</figcaption>
    </figure>
  </div>
</section>

<section class="tr-titan" data-alt="16">
  <div class="tr-bg">${pic(shot("titan"), { sizes: "100vw" })}</div>
  <div class="wrap">
    <div class="tr-titan-in">
      ${alt(16, "eye to eye")}
      <h2>Press Tab</h2>
      <p>You are the Attack Titan now. He is slow to start and slow to stop, and market stalls do not count as obstacles.</p>
      ${keys(g.titanKeys)}
    </div>
  </div>
</section>

<section class="tr-sec tr-ink" data-alt="8">
  ${roofs(31)}
  <div class="wrap">
    <div class="tr-two">
      <div>
        ${alt(8, "inside the workshop")}
        <h2>How it is built</h2>
      </div>
      <p class="tr-text">Unreal Engine 5.9, C++ first. The rules of the game live in code, the numbers in data assets, and the town is generated by Python scripts, so a new street plan is one command and not a week of placing houses.</p>
    </div>
    <dl class="tr-figures">${p.stats.map(([k, v]) => `<div><dd>${esc(v)}</dd><dt>${esc(k)}</dt></div>`).join("")}</dl>
    <div class="tr-made">
      ${p.sections.map((s) => `<div><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></div>`).join("")}
    </div>
    <div class="tr-pics">${["roofs", "river", "pair"].map((n) => `<figure>${pic(shot(n), { sizes: "(max-width: 700px) 100vw, 380px" })}</figure>`).join("")}</div>
    <div class="tr-table"><table>
      <caption>Time per frame in the packaged game, median. 16.7 ms is 60 frames a second.</caption>
      <thead><tr><th scope="col">Scene</th>${g.bench.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${g.bench.rows.map(([n, ...v]) => `<tr><th scope="row">${esc(n)}</th>${v.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>
    <ul class="tr-stack">${chips(p.stack, "")}</ul>
  </div>
</section>

<section class="tr-sec tr-breach" data-alt="0" id="download">
  ${roofs(47)}
  <div class="wrap">
    ${alt(0, "the breach")}
    <h2>Go on, then</h2>
    <div class="tr-cta">${button("tr-get-big")}<a class="tr-more" href="${p.links.release}" target="_blank" rel="noopener">Release page on GitHub</a></div>
    <div class="tr-three">
      <div><h3>Starting it</h3>
        <ol>${g.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>
      <div><h3>What it needs</h3>
        <dl class="tr-needs">${g.requirements.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
      <div><h3>Keys</h3>${keys(g.controls)}</div>
    </div>
    <p class="tr-known">${esc(g.known)}</p>
    <p class="tr-hash">SHA-256 <code class="sel">${esc(g.sha256)}</code> <button class="copy" type="button" data-copy="${esc(g.sha256)}">Copy</button></p>
    <div class="tr-credits">
      <h3>Credits</h3>
      <p>The Titan's model is based on <a href="https://sketchfab.com/3d-models/eren-attack-on-titan-e249261e7d4a4bb48ffbd0a7f84001a0" target="_blank" rel="noopener">“Eren - attack on titan” by AZlZ</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, changed: new skeleton, materials and movements. Lettering: Cinzel and Barlow Condensed, SIL Open Font License.</p>
      <p>A free, non-commercial fan project. It is not connected with or approved by the makers of Attack on Titan. The names and the emblem belong to their owners.</p>
    </div>
    <nav class="tr-pn" aria-label="More ${label.toLowerCase()}">
      ${prev ? `<a href="${base}/${prev.slug}">← ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a href="${base}/${next.slug}">${esc(next.title)} →</a>` : ""}
    </nav>
  </div>
</section>
</article>`;

  return layout({
    path: `${base}/${p.slug}`,
    title: p.title,
    section: base,
    body,
    ogImage: `${site.domain}/images/projects/trost-og.jpg`,
    seoTitle: `${p.title}, a free fan game for Windows · ${site.seoName}`,
    description: `${p.tagline} Free Windows download, ${g.fileSize}.`,
    head: `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&family=Cinzel:wght@700;900&display=swap">
<link rel="stylesheet" href="/assets/trost.css">`,
    scripts: `<script src="/assets/trost.js" defer></script>`,
    jsonld: ld({
      "@context": "https://schema.org",
      "@type": "VideoGame",
      name: p.title,
      description: p.summary,
      genre: ["Action", "Fan game"],
      gamePlatform: "PC (Windows)",
      operatingSystem: "Windows 10, Windows 11",
      applicationCategory: "Game",
      softwareVersion: g.version,
      downloadUrl: p.links.download,
      author: { "@id": PERSON_ID, "@type": "Person", name: site.fullName },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
      screenshot: p.images.map((im) => abs(im[0])),
      image: abs(p.images[0][0]),
      mainEntityOfPage: site.domain + `${base}/${p.slug}`,
    }),
  });
}
