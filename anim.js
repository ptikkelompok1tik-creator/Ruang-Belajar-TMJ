/* Judul (h1, h2) muncul per kata saat discroll, memakai GSAP + ScrollTrigger.
   Jika GSAP gagal dimuat atau pengunjung memilih "kurangi gerakan", judul tampil biasa. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !window.gsap || !window.ScrollTrigger) {
    root.classList.remove("anim");
    window.splitReveal = () => {};
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // Pecah teks jadi kata, elemen di dalamnya (mis. <em>) tetap utuh.
  const split = (el) => {
    const words = [];
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(" ");
            const mask = document.createElement("span");
            const inner = document.createElement("span");
            mask.className = "w";
            inner.className = "wi";
            inner.textContent = part;
            mask.setAttribute("aria-hidden", "true");
            mask.append(inner);
            frag.append(mask);
            words.push(inner);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    walk(el);
    return words;
  };

  window.splitReveal = (scope = document) => {
    // buang trigger milik judul yang sudah dihapus dari halaman (mis. pindah mata kuliah)
    ScrollTrigger.getAll().forEach((t) => {
      if (t.trigger && !document.contains(t.trigger)) t.kill();
    });

    scope.querySelectorAll("h1, h2").forEach((el) => {
      if (el.dataset.split) return;
      el.dataset.split = "1";
      const words = split(el);
      if (!words.length) return;
      gsap.from(words, {
        yPercent: 115,
        duration: 0.8,
        ease: "power3.out",
        stagger: Math.min(0.07, 0.9 / words.length),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    root.classList.remove("anim");
    ScrollTrigger.refresh();
  };

  window.splitReveal();
})();
