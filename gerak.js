/* Lenis (smooth scroll) + Motion (kartu masuk dan hover).
   Semua dilewati jika pengunjung memilih "kurangi gerakan". Jika pustaka gagal dimuat, halaman tetap normal. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* ---------- Lenis: smooth scroll, disambung ke ScrollTrigger ---------- */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    window.lenis = lenis;
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  const M = window.Motion;
  if (!M || !M.animate || !M.inView) return;
  const { animate, inView } = M;

  /* ---------- Motion: kartu masuk saat terlihat ---------- */
  const SEL = ".card, .cat > *, .mk";
  const done = new WeakSet();
  let n = 0, last = 0;

  const enter = (els) => {
    els.forEach((el) => {
      if (done.has(el)) return;
      done.add(el);
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      inView(el, () => {
        // kartu yang muncul bersamaan masuk berurutan, maksimal 6 langkah
        const now = performance.now();
        n = now - last < 120 ? n + 1 : 0;
        last = now;
        animate(el, { opacity: 1, y: [16, 0] }, { duration: 0.55, delay: Math.min(n, 6) * 0.06, ease: [0.22, 1, 0.36, 1] })
          .finished.then(() => { el.style.opacity = ""; });
      }, { margin: "0px 0px -8% 0px" });
    });
  };

  enter([...document.querySelectorAll(SEL)]);

  // Kartu yang digambar lewat JavaScript. Hanya isian pertama yang dianimasikan;
  // saat filter mengganti isi (ada node yang dibuang), kartu langsung tampil agar tidak berkedip tiap ketikan.
  new MutationObserver((list) => {
    list.forEach((m) => {
      if (m.removedNodes.length || !m.addedNodes.length) return;
      const found = [];
      m.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.matches(SEL)) found.push(node);
        found.push(...node.querySelectorAll(SEL));
      });
      enter(found);
    });
  }).observe(document.querySelector("main"), { childList: true, subtree: true });

  /* ---------- Motion: hover (hanya perangkat dengan mouse) ---------- */
  if (!matchMedia("(hover: hover)").matches) return;
  const ease = { duration: 0.25, ease: "easeOut" };
  const effect = {
    ".bs-c": (el) => [el, { y: -3 }],
    ".mk": (el) => [el.querySelector("i"), { x: 6 }],
    ".cat > a": (el) => [el.querySelector(".no"), { x: 8 }],
  };
  const pick = (target) => {
    for (const sel in effect) {
      const el = target.closest && target.closest(sel);
      if (el) { const [node, to] = effect[sel](el); return node ? { el, node, to } : null; }
    }
    return null;
  };
  let active = null;
  const reset = (a) => animate(a.node, Object.fromEntries(Object.keys(a.to).map((k) => [k, 0])), ease);

  document.addEventListener("pointerover", (e) => {
    const next = pick(e.target);
    if (active && (!next || next.el !== active.el)) { reset(active); active = null; }
    if (next && !active) { active = next; animate(next.node, next.to, ease); }
  });
  document.addEventListener("pointerout", (e) => {
    if (active && !active.el.contains(e.relatedTarget)) { reset(active); active = null; }
  });
})();
