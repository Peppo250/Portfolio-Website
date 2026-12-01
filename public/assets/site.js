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
})();
