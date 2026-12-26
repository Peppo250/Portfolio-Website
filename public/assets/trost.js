// The page of the fan game: the altimeter, the route on the map, and a small swing game.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── altimeter ──
  const meter = document.querySelector(".tr-meter");
  const metres = document.getElementById("tr-metres");
  const stops = [...document.querySelectorAll("[data-alt]")];
  let asked = false;
  const measure = () => {
    asked = false;
    if (!meter || !stops.length) return;
    // Height at the middle of the window, between the middles of the sections.
    const eye = innerHeight / 2;
    const at = stops.map((s) => { const r = s.getBoundingClientRect(); return [r.top + Math.min(r.height / 2, innerHeight / 2), Number(s.dataset.alt)]; });
    let h = at[0][1];
    for (let i = 0; i < at.length; i++) {
      const [y, a] = at[i], n = at[i + 1];
      if (y > eye) break;
      h = n && n[0] > eye ? a + (n[1] - a) * ((eye - y) / (n[0] - y)) : a;
    }
    const whole = document.documentElement.scrollHeight - innerHeight;
    const down = whole > 0 ? Math.min(1, Math.max(0, scrollY / whole)) : 0;
    const room = meter.clientHeight - 60;
    meter.style.setProperty("--down", ((down * room + 6) / meter.clientHeight).toFixed(4));
    meter.style.setProperty("--at", `${(down * room).toFixed(1)}px`);
    metres.textContent = Math.round(h);
  };
  const ask = () => { if (!asked) { asked = true; requestAnimationFrame(measure); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  measure();

  // ── the route draws itself ──
  const route = document.getElementById("tr-route");
  if (route && !calm && "IntersectionObserver" in window) {
    route.style.strokeDashoffset = "1";
    new IntersectionObserver((seen, io) => {
      if (!seen.some((s) => s.isIntersecting)) return;
      io.disconnect();
      route.style.transition = "stroke-dashoffset 2.6s ease-in-out";
      route.style.strokeDashoffset = "0";
    }, { threshold: 0.4 }).observe(route.closest("figure"));
  }

  // ── the swing ──
  const cv = document.getElementById("tr-toy");
  const g = cv?.getContext("2d");
  if (!g) return;
  const W = cv.width, H = cv.height, GROUND = H - 34, INK = "#17130F";
  const far = document.getElementById("tr-far"), cut = document.getElementById("tr-cut");
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const TOWERS = 330;
  const tower = (i) => ({ x: i * TOWERS + rnd(i) * 90, top: 46 + rnd(i + 0.5) * 60, w: 50 });
  // Every fourth gap has a giant in it, never the first.
  const giant = (i) => (i > 0 && i % 3 === 1 ? { i, x: i * TOWERS + 215, h: 190 + rnd(i + 0.2) * 60 } : null);

  let me, held, rope, felled, puffs, played = false;
  const reset = () => {
    me = { x: 60, y: 190, vx: 330, vy: -120 };
    held = false; rope = null; felled = new Set(); puffs = [];
  };
  reset();

  const hook = () => {
    // The next tower ahead that is not yet too close.
    let i = Math.floor(me.x / TOWERS);
    while (tower(i).x < me.x + 110) i++;
    const t = tower(i);
    rope = { x: t.x, y: t.top + 6, l: Math.hypot(t.x - me.x, t.top + 6 - me.y) };
  };
  const press = () => { held = true; hook(); };
  const release = () => {
    // Letting go on the way up is worth most: the arc becomes height and speed.
    if (held && rope && me.x > rope.x - 20) { me.vx += 130; me.vy -= 190; }
    held = false; rope = null;
  };

  const step = (dt) => {
    me.vy += (rope ? 760 : 560) * dt;
    if (rope) {
      // Reeling in is what gives him height.
      rope.l = Math.max(95, rope.l - 210 * dt);
      const dx = me.x - rope.x, dy = me.y - rope.y, d = Math.hypot(dx, dy) || 1;
      if (d > rope.l) {
        const nx = dx / d, ny = dy / d, out = me.vx * nx + me.vy * ny;
        if (out > 0) { me.vx -= out * nx; me.vy -= out * ny; }
        me.x = rope.x + nx * rope.l; me.y = rope.y + ny * rope.l;
      }
      me.vx += 60 * dt;
      // Past the tower and rising, or left hanging: on to the next one.
      if (me.x - rope.x > rope.l * 0.62 || (me.x > rope.x - 40 && Math.hypot(me.vx, me.vy) < 110)) hook();
    }
    const v = Math.hypot(me.vx, me.vy), most = 760;
    if (v > most) { me.vx *= most / v; me.vy *= most / v; }
    me.x += me.vx * dt; me.y += me.vy * dt;
    if (me.y > GROUND - 20) { me.y = GROUND - 20; me.vy = Math.min(0, me.vy); me.vx += (190 - me.vx) * Math.min(1, dt * 4); }
    if (me.y < 14) { me.y = 14; me.vy = Math.max(0, me.vy); }
    if (me.vx < 60 && !rope) me.vx += 300 * dt;

    const near = Math.floor(me.x / TOWERS);
    for (let i = near - 1; i <= near + 1; i++) {
      const G = giant(i);
      if (!G || felled.has(i)) continue;
      if (Math.hypot(me.x - (G.x - 13), me.y - (GROUND - G.h + 44)) < 46 && Math.abs(me.vx) > 200) {
        felled.add(i);
        for (let k = 0; k < 16; k++) puffs.push({ x: G.x + (rnd(k + i) - 0.5) * 70, y: GROUND - rnd(k * 3 + i) * G.h, r: 14 + rnd(k * 7) * 26, t: 0, l: 1.3 + rnd(k * 5) });
      }
    }
    puffs.forEach((p) => { p.t += dt; p.y -= 46 * dt; p.r += 13 * dt; });
    puffs = puffs.filter((p) => p.t < p.l);
  };

  // ── drawing: flat paint, black outline ──
  const shape = (pts, fill, line = 2.5) => {
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    g.fillStyle = fill; g.fill();
    if (line) { g.strokeStyle = INK; g.lineWidth = line; g.stroke(); }
  };
  const limb = (pts, w, fill) => {
    g.lineCap = g.lineJoin = "round";
    for (const [c, s] of [[INK, w + 5], [fill, w]]) { g.strokeStyle = c; g.lineWidth = s; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  };
  const ROOF = ["#C2461F", "#B23A18", "#CE5A2B"], WALL = ["#E9DAB4", "#D9C79C", "#F0E4C4"];

  const draw = () => {
    const cam = me.x - W * 0.34;
    g.fillStyle = "#2C6A99"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#6FA0BC"; g.fillRect(0, H * 0.42, W, H);
    // Clouds and the town far off move slower.
    for (let i = Math.floor((cam * 0.12) / 260) - 1; i < (cam * 0.12 + W) / 260 + 1; i++) {
      const x = i * 260 - cam * 0.12 + rnd(i) * 120, y = 60 + rnd(i + 9) * 120;
      g.fillStyle = "#F1E7CB";
      for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 30, y + Math.sin(k * 2 + i) * 10, 34 + rnd(i + k) * 22, 15 + rnd(i * 2 + k) * 12, 0, 0, 7); g.fill(); }
    }
    for (let i = Math.floor((cam * 0.4) / 70) - 1; i < (cam * 0.4 + W) / 70 + 1; i++) {
      const x = i * 70 - cam * 0.4, h = 120 + rnd(i + 40) * 80;
      shape([[x, H], [x, H - h], [x + 36, H - h - 26], [x + 72, H - h], [x + 72, H]], "#8C6B5E", 0);
    }
    const from = Math.floor(cam / TOWERS) - 1, to = Math.ceil((cam + W) / TOWERS) + 1;
    for (let i = from; i <= to; i++) {
      const t = tower(i), x = t.x - cam;
      shape([[x - 25, H], [x - 25, t.top + 34], [x + 25, t.top + 34], [x + 25, H]], "#A79E88");
      shape([[x - 33, t.top + 36], [x, t.top], [x + 33, t.top + 36]], "#5B5A5C");
      g.fillStyle = INK;
      for (let k = 0; k < 4; k++) g.fillRect(x - 5, t.top + 58 + k * 58, 10, 18);
      for (let k = 0; k < 3; k++) {
        const b = i * 3 + k, bx = i * TOWERS + 62 + k * 88 + rnd(b) * 14 - cam, h = 74 + rnd(b + 0.3) * 62, w = 82;
        if (giant(i) && k === 1) continue;
        shape([[bx, H], [bx, GROUND - h], [bx + w, GROUND - h], [bx + w, H]], WALL[b % 3 < 0 ? 0 : b % 3]);
        shape([[bx - 7, GROUND - h + 2], [bx + 14, GROUND - h - 34], [bx + w - 14, GROUND - h - 34], [bx + w + 7, GROUND - h + 2]], ROOF[Math.floor(rnd(b + 0.8) * 3)]);
        g.fillStyle = "#38505A"; g.strokeStyle = "#5A3A22"; g.lineWidth = 3;
        for (let c = 0; c < 2; c++) for (let r = 0; r < 2; r++) { const q = [bx + 14 + c * 36, GROUND - h + 16 + r * 38, 17, 22]; g.fillRect(...q); g.strokeRect(...q); }
      }
      const G = giant(i);
      if (G && !felled.has(i)) {
        const gx = G.x - cam, top = GROUND - G.h, skin = "#D9A08A", sway = calm ? 0 : Math.sin(me.x / 160 + i) * 4;
        limb([[gx - 13, GROUND - 4], [gx - 11, GROUND - G.h * 0.42]], 19, skin);
        limb([[gx + 15, GROUND - 4], [gx + 10, GROUND - G.h * 0.42]], 19, skin);
        limb([[gx - 26, top + 66], [gx - 40 + sway, top + 112], [gx - 35, top + 152]], 13, skin);
        shape([[gx - 29, top + 58], [gx + 26, top + 56], [gx + 21, GROUND - G.h * 0.38], [gx - 21, GROUND - G.h * 0.38]], skin, 3);
        limb([[gx + 24, top + 66], [gx + 40 - sway, top + 110], [gx + 46, top + 150]], 13, skin);
        limb([[gx + 2, top + 52], [gx + 4, top + 38]], 19, skin);
        g.beginPath(); g.ellipse(gx + 8, top + 24, 19, 24, 0.1, 0, 7); g.fillStyle = skin; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
        g.beginPath(); g.ellipse(gx + 2, top + 13, 19, 14, -0.35, 0, 7); g.fillStyle = "#4A2B1C"; g.fill(); g.stroke();
        const glow = g.createRadialGradient(gx - 11, top + 45, 2, gx - 11, top + 45, 26);
        glow.addColorStop(0, "rgb(255 226 130 / 1)"); glow.addColorStop(1, "rgb(255 200 90 / 0)");
        g.fillStyle = glow; g.beginPath(); g.arc(gx - 11, top + 45, 26, 0, 7); g.fill();
      }
    }
    g.fillStyle = "#9A8F76"; g.fillRect(0, GROUND, W, H); g.fillStyle = INK; g.fillRect(0, GROUND, W, 3);
    puffs.forEach((p) => { g.globalAlpha = 0.75 * (1 - p.t / p.l); g.fillStyle = "#FFF9EA"; g.beginPath(); g.arc(p.x - cam, p.y, p.r, 0, 7); g.fill(); });
    g.globalAlpha = 1;

    // Stefan: cape, body, legs that trail behind, two blades.
    const x = me.x - cam, y = me.y, a = Math.max(-0.7, Math.min(0.7, me.vy / 900)), run = y >= GROUND - 21;
    if (rope) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 6, y - 4); g.lineTo(rope.x - cam, rope.y); g.stroke(); }
    g.save(); g.translate(x, y); g.scale(1.4, 1.4); g.rotate(run ? 0.1 : a * 0.7 + 0.35);
    if (!run) { g.fillStyle = "rgb(255 255 255 / .6)"; g.beginPath(); g.moveTo(-8, 5); g.lineTo(-64, 0); g.lineTo(-64, 15); g.fill(); }
    const s = run && !calm ? Math.sin(me.x / 9) * 9 : 0;
    limb([[0, 6], [run ? s : -9, 19]], 5, "#5B4632"); limb([[2, 6], [run ? -s : -3, 21]], 5, "#5B4632");
    shape([[-6, -9], [7, -9], [6, 8], [-5, 8]], "#6A553C", 2);
    shape([[5, -11], [-7, -12], [-29, -1 + a * 8], [-22, 7], [-4, 2]], "#A31A2B", 2);
    g.strokeStyle = "#E8EEF0"; g.lineWidth = 3; g.beginPath(); g.moveTo(8, 0); g.lineTo(29, 9); g.moveTo(4, 4); g.lineTo(22, 18); g.stroke();
    g.beginPath(); g.arc(3, -16, 6.5, 0, 7); g.fillStyle = "#E3BE6C"; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    g.restore();
    far.textContent = Math.max(0, Math.round((me.x - 60) / 12)); cut.textContent = felled.size;
  };

  // ── running: by itself until somebody plays, only while in view ──
  let seen = false, last = 0, spare = 0;
  const auto = () => { if (rope ? me.vy < -60 && me.vx > 120 && me.y < 360 : me.y > 440 || (me.y > 200 && me.vy > 40)) (rope ? release : press)(); };
  const frame = (now) => {
    if (!seen || document.hidden) { last = 0; return; }
    spare += last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    for (; spare >= 1 / 120; spare -= 1 / 120) { if (!played) auto(); step(1 / 120); }
    draw();
    requestAnimationFrame(frame);
  };
  const start = () => { if (seen && !document.hidden && !last && (played || !calm)) requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) release(); start(); }, { threshold: 0.15 }).observe(cv);
  document.addEventListener("visibilitychange", start);

  const down = () => { if (!played) { played = true; reset(); start(); } press(); };
  cv.addEventListener("pointerdown", (e) => { cv.focus({ preventScroll: true }); cv.setPointerCapture(e.pointerId); down(); });
  ["pointerup", "pointercancel"].forEach((n) => cv.addEventListener(n, release));
  cv.addEventListener("contextmenu", (e) => e.preventDefault());
  cv.addEventListener("keydown", (e) => { if (e.code === "Space") { e.preventDefault(); if (!e.repeat) down(); } });
  cv.addEventListener("keyup", (e) => { if (e.code === "Space") { e.preventDefault(); release(); } });
  cv.addEventListener("blur", release);
  // Lets the page's own check drive it.
  cv.trost = { get me() { return me; }, get felled() { return felled.size; }, step, press, release, draw };
  draw();
})();
