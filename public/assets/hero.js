// Home page: live normal-map hero, rotating role word, "Latest" carousel.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 1. Procedural normal-map surface (WebGL) ───────────────── */
  const canvas = document.getElementById("hero-canvas");
  const gl = canvas && canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
  if (gl) {
    const vs = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
    const fs = `
precision highp float;
uniform vec2 uRes; uniform vec2 uMouse; uniform float uTime; uniform float uMode; uniform float uSeed;
uniform vec3 uDeep; uniform vec3 uBase; uniform vec3 uPop; uniform float uDark;

vec2 hash2(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))) + uSeed;
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
}
float perlin(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(dot(hash2(i), f), dot(hash2(i + vec2(1,0)), f - vec2(1,0)), u.x),
             mix(dot(hash2(i + vec2(0,1)), f - vec2(0,1)), dot(hash2(i + vec2(1,1)), f - vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float a = 0.5, s = 0.0;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++){ s += a * perlin(p); p = r * p * 2.02; a *= 0.5; }
  return s;
}
float height(vec2 p){
  vec2 q = vec2(fbm(p + vec2(0.0, uTime * 0.03)), fbm(p + vec2(5.2, 1.3) - uTime * 0.02));
  return fbm(p + 1.6 * q);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * asp, uv.y) * 2.4;
  float e = 2.0 / uRes.y;
  float h  = height(p);
  float hx = height(p + vec2(e, 0.0));
  float hy = height(p + vec2(0.0, e));
  vec3 n = normalize(vec3((h - hx) / e * 0.11, (h - hy) / e * 0.11, 1.0));

  // Tangent-space normal map view: the classic lilac/blue texture.
  vec3 nmap = n * 0.5 + 0.5;

  // Lit view: cursor is a point light skimming the surface.
  vec2 m = vec2(uMouse.x * asp, uMouse.y) * 2.4;
  vec3 L = vec3(m - p, 0.55);
  float dist = length(L.xy);
  L = normalize(L);
  float diff = max(dot(n, L), 0.0);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 28.0);
  float fall = 1.0 / (1.0 + dist * dist * 0.9);
  float hn = clamp(h * 1.1 + 0.5, 0.0, 1.0);
  vec3 col = mix(uDeep, uBase, hn) * (0.42 + 0.85 * diff);
  // Topographic contour lines, lit by the cursor.
  float iso = abs(fract(hn * 9.0) - 0.5);
  float line = 1.0 - smoothstep(0.0, 0.035, iso);
  col = mix(col, uPop, line * (0.06 + 0.5 * fall) * mix(0.6, 0.55, uDark));
  col += uPop * spec * fall * mix(0.35, 0.9, uDark);
  col += uPop * fall * 0.06 * uDark;

  vec3 outc = mix(col, nmap, uMode);
  gl_FragColor = vec4(outc, 1.0);
}`;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const U = (n) => gl.getUniformLocation(prog, n);
      const u = { res: U("uRes"), mouse: U("uMouse"), time: U("uTime"), mode: U("uMode"), seed: U("uSeed"),
        deep: U("uDeep"), base: U("uBase"), pop: U("uPop"), dark: U("uDark") };

      const hex = (v) => { v = v.trim().replace("#", ""); return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255); };
      const readColors = () => {
        const cs = getComputedStyle(document.documentElement);
        gl.uniform3fv(u.deep, hex(cs.getPropertyValue("--hero-deep")));
        gl.uniform3fv(u.base, hex(cs.getPropertyValue("--hero-base")));
        gl.uniform3fv(u.pop, hex(cs.getPropertyValue("--hero-pop")));
        gl.uniform1f(u.dark, cs.getPropertyValue("--hero-dark").trim() === "1" ? 1 : 0);
        draw();
      };

      // Render below native res (the texture is soft anyway); lower still on phones.
      const SCALE = matchMedia("(max-width: 720px)").matches ? 0.38 : 0.6;
      const resize = () => {
        const r = canvas.getBoundingClientRect();
        const dpr = Math.min(devicePixelRatio || 1, 2) * SCALE;
        canvas.width = Math.max(1, Math.round(r.width * dpr));
        canvas.height = Math.max(1, Math.round(r.height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(u.res, canvas.width, canvas.height);
        draw();
      };

      let mouse = [0.72, 0.62], target = [0.72, 0.62], mode = 0, modeT = 0, t = 0, seed = 1619, visible = true, raf = 0;
      const draw = () => {
        gl.uniform2f(u.mouse, mouse[0], mouse[1]);
        gl.uniform1f(u.time, t);
        gl.uniform1f(u.mode, modeT);
        gl.uniform1f(u.seed, (seed % 997) * 0.731);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      let last = performance.now();
      const loop = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        if (!reduce) t += dt;
        mouse[0] += (target[0] - mouse[0]) * 0.08;
        mouse[1] += (target[1] - mouse[1]) * 0.08;
        modeT += (mode - modeT) * 0.12;
        draw();
        raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
      };
      const kick = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };

      const hero = canvas.parentElement;
      hero.addEventListener("pointermove", (e) => {
        const r = canvas.getBoundingClientRect();
        target = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
        kick();
      });
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); }).observe(canvas);
      document.addEventListener("visibilitychange", kick);
      addEventListener("resize", resize);

      const modeBtn = document.getElementById("hero-mode");
      modeBtn?.addEventListener("click", () => {
        mode = mode ? 0 : 1;
        modeBtn.setAttribute("aria-pressed", String(!!mode));
        modeBtn.textContent = mode ? "Show lit surface" : "Show normal map";
        if (reduce) modeT = mode;
        kick();
      });
      document.getElementById("hero-seed-btn")?.addEventListener("click", () => {
        seed = Math.floor(Math.random() * 9000) + 1000;
        const el = document.getElementById("hero-seed");
        if (el) el.textContent = seed;
        kick();
      });

      new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      matchMedia("(prefers-color-scheme: dark)").addEventListener("change", readColors);

      resize();
      readColors();
      canvas.classList.add("ready");
      kick();
    }
  }

  /* ── 2. Rotating role word ──────────────────────────────────── */
  const word = document.getElementById("role-word");
  if (word && !reduce) {
    let roles = [];
    try { roles = JSON.parse(word.dataset.roles || "[]"); } catch (e) {}
    let i = 0;
    if (roles.length > 1)
      setInterval(() => {
        word.classList.add("out");
        setTimeout(() => {
          i = (i + 1) % roles.length;
          word.textContent = roles[i];
          word.classList.remove("out");
        }, 320);
      }, 2600);
  }

  /* ── 3. Carousel ────────────────────────────────────────────── */
  const car = document.getElementById("car");
  if (!car) return;
  const slides = [...car.querySelectorAll(".slide")];
  const bar = document.getElementById("car-bar");
  const playBtn = document.getElementById("car-play");
  const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : car.clientWidth);
  const atEnd = () => car.scrollLeft + car.clientWidth >= car.scrollWidth - 4;
  const go = (dir) => {
    if (dir > 0 && atEnd()) car.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
    else if (dir < 0 && car.scrollLeft <= 4) car.scrollTo({ left: car.scrollWidth, behavior: reduce ? "auto" : "smooth" });
    else car.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  };
  document.getElementById("car-prev")?.addEventListener("click", () => { go(-1); restart(); });
  document.getElementById("car-next")?.addEventListener("click", () => { go(1); restart(); });
  car.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); restart(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); restart(); }
  });

  const updateBar = () => {
    const max = car.scrollWidth - car.clientWidth;
    const frac = max > 0 ? car.scrollLeft / max : 0;
    const vis = car.clientWidth / car.scrollWidth;
    if (bar) { bar.style.width = `${Math.max(vis, 0.08) * 100}%`; bar.style.left = `${frac * (1 - Math.max(vis, 0.08)) * 100}%`; }
  };
  car.addEventListener("scroll", updateBar, { passive: true });
  addEventListener("resize", updateBar);
  updateBar();

  // Autoplay: pauses on hover, focus, touch, when off-screen, or when the visitor pauses it.
  let playing = !reduce, hovering = false, onScreen = false, timer = 0;
  const DELAY = 4200;
  const tick = () => { if (playing && !hovering && onScreen && !document.hidden) go(1); };
  function restart() { clearInterval(timer); timer = setInterval(tick, DELAY); }
  const setPlay = (v) => {
    playing = v;
    if (playBtn) {
      playBtn.setAttribute("aria-pressed", String(v));
      playBtn.setAttribute("aria-label", v ? "Pause autoplay" : "Play autoplay");
      playBtn.textContent = v ? "❚❚" : "▶";
    }
  };
  setPlay(playing);
  playBtn?.addEventListener("click", () => { setPlay(!playing); restart(); });
  car.addEventListener("pointerenter", () => (hovering = true));
  car.addEventListener("pointerleave", () => (hovering = false));
  car.addEventListener("focusin", () => (hovering = true));
  car.addEventListener("focusout", () => (hovering = false));
  car.addEventListener("touchstart", () => setPlay(false), { passive: true });
  new IntersectionObserver(([en]) => (onScreen = en.isIntersecting), { threshold: 0.4 }).observe(car);
  restart();
})();
