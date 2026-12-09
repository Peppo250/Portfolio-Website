(() => {
  const root = document.documentElement;
  const dark = () =>
    root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;

  document.getElementById("theme")?.addEventListener("click", () => {
    const next = dark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });

  const top = document.querySelector(".top");
  const onScroll = () => top?.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        b.textContent = "Copied";
      } catch (e) {
        const s = getSelection(), r = document.createRange();
        r.selectNodeContents(b.previousElementSibling);
        s.removeAllRanges(); s.addRange(r);
        b.textContent = "Selected";
      }
      setTimeout(() => (b.textContent = "Copy"), 1600);
    })
  );

  // Certificate viewer
  const viewer = document.getElementById("viewer");
  if (viewer) {
    const img = document.getElementById("viewer-img");
    const t = document.getElementById("viewer-t");
    const m = document.getElementById("viewer-m");
    const links = document.getElementById("viewer-links");
    const close = () => (viewer.open ? viewer.close() : null);
    document.querySelectorAll("[data-cert-full]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const d = btn.dataset;
        img.src = d.certFull;
        img.alt = d.certTitle + " certificate";
        t.textContent = d.certTitle;
        m.textContent = d.certMeta;
        links.innerHTML = "";
        const add = (href, label) => {
          if (!href) return;
          const a = document.createElement("a");
          a.className = "btn"; a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = label;
          links.appendChild(a);
        };
        add(d.certPdf, "Open original PDF");
        add(d.certVerify, "Verify on Udemy");
        add(d.certFull, "Open full image");
        if (typeof viewer.showModal === "function") viewer.showModal();
        else window.open(d.certFull, "_blank");
      })
    );
    document.getElementById("viewer-close")?.addEventListener("click", close);
    viewer.addEventListener("click", (e) => { if (e.target === viewer) close(); });
  }

  // Game product page: interactive screenshot stage, lightbox & scroll reveal
  const stage = document.querySelector("[data-gp-gallery]");
  if (stage) {
    let slides = [];
    try { slides = JSON.parse(stage.dataset.gpGallery || "[]"); } catch (e) {}
    let idx = 0;
    const mainImg = document.getElementById("gp-main-img");
    const tagEl = document.getElementById("gp-tag");
    const capEl = document.getElementById("gp-cap");
    const thumbs = [...stage.querySelectorAll(".gp-thumb")];
    const lb = document.getElementById("gp-lightbox");
    const lbImg = document.getElementById("gp-lb-img");
    const lbTag = document.getElementById("gp-lb-tag");
    const lbCap = document.getElementById("gp-lb-cap");

    const syncLightbox = () => {
      const s = slides[idx];
      if (!lb || !s) return;
      lbImg.src = s.src;
      lbImg.alt = s.alt;
      lbTag.textContent = `${s.tag || "Screenshot"} · ${String(idx + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      lbCap.textContent = s.alt;
    };

    const setSlide = (nextIdx) => {
      if (!slides.length) return;
      idx = ((nextIdx % slides.length) + slides.length) % slides.length;
      const s = slides[idx];
      if (mainImg && s) {
        mainImg.classList.add("is-swapping");
        const pre = new Image();
        pre.onload = () => {
          mainImg.src = s.src;
          mainImg.srcset = s.small && s.w > 800 ? `${s.small} 800w, ${s.src} ${s.w}w` : "";
          mainImg.alt = s.alt;
          requestAnimationFrame(() => mainImg.classList.remove("is-swapping"));
        };
        pre.onerror = () => mainImg.classList.remove("is-swapping");
        pre.src = s.src;
      }
      if (tagEl && s) {
        tagEl.textContent = `${s.tag || "Screenshot"} · ${String(idx + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      }
      if (capEl && s) capEl.textContent = s.alt;
      thumbs.forEach((t, i) => {
        const on = i === idx;
        t.classList.toggle("active", on);
        t.setAttribute("aria-pressed", String(on));
      });
      if (lb?.open) syncLightbox();
    };

    const openLb = (startIdx = idx) => {
      setSlide(startIdx);
      syncLightbox();
      if (lb && typeof lb.showModal === "function") lb.showModal();
      else if (slides[idx]) window.open(slides[idx].src, "_blank");
    };

    thumbs.forEach((btn) => btn.addEventListener("click", () => setSlide(Number(btn.dataset.gpIdx || 0))));
    document.getElementById("gp-prev")?.addEventListener("click", () => setSlide(idx - 1));
    document.getElementById("gp-next")?.addEventListener("click", () => setSlide(idx + 1));
    document.getElementById("gp-stage-open")?.addEventListener("click", () => openLb(idx));
    document.getElementById("gp-zoom-btn")?.addEventListener("click", () => openLb(idx));
    document.querySelectorAll("[data-gp-open]").forEach((btn) =>
      btn.addEventListener("click", () => openLb(Number(btn.dataset.gpOpen || 0)))
    );
    document.getElementById("gp-lb-prev")?.addEventListener("click", () => setSlide(idx - 1));
    document.getElementById("gp-lb-next")?.addEventListener("click", () => setSlide(idx + 1));
    document.getElementById("gp-lb-close")?.addEventListener("click", () => lb?.close());
    lb?.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    addEventListener("keydown", (e) => {
      if (!lb?.open) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); setSlide(idx - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); setSlide(idx + 1); }
    });

    const reveals = [...document.querySelectorAll(".gp-reveal")];
    if (reveals.length && !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      const checkVisible = () => {
        const vh = window.innerHeight || 900;
        reveals.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < vh + 80) el.classList.add("in");
        });
      };
      root.classList.add("gp-anim");
      const io = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        }),
        { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
      );
      reveals.forEach((el, i) => {
        el.style.setProperty("--d", `${(i % 4) * 50}ms`);
        io.observe(el);
      });
      requestAnimationFrame(checkVisible);
      addEventListener("hashchange", () => setTimeout(checkVisible, 60));
    }
  }
})();
