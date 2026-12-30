(function () {
  const slug = new URLSearchParams(location.search).get("c");
  const coll = COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];

  document.title = coll.title + " – Luke Mathews";

  const body = document.body;
  const sheet = document.getElementById("sheet");
  const stage = document.getElementById("stage");
  const strip = document.getElementById("strip");
  const counter = document.getElementById("counter");
  const backBtn = document.getElementById("backToSheet");

  function thumbName(src) {
    return src.split("/").pop().replace(/\.mp4$/, ".jpg");
  }
  function thumbSrc(src) {
    return "images/thumbs/" + thumbName(src);
  }
  function thumbSmSrc(src) {
    return "images/thumbs-sm/" + thumbName(src);
  }

  // Archive is the catch-all, not a category: on hover show the
  // collection a photo really belongs to (or UNFILED if none).
  let catOf = null;
  function tagFor(im) {
    if (coll.slug !== "archive") return coll.title;
    if (!catOf) {
      catOf = {};
      for (const c2 of COLLECTIONS) {
        if (c2.slug === "archive") continue;
        for (const im2 of c2.images) catOf[im2.src.split("/").pop()] = c2.title;
      }
    }
    return catOf[im.src.split("/").pop()] || "UNFILED";
  }

  /* ---------- contact sheet (interim screen) ---------- */

  const head = document.createElement("div");
  head.className = "sheet-head";
  head.innerHTML =
    '<div class="intro-title">' + coll.title +
    '<button class="info-i" id="infoBtn" type="button" aria-label="About this collection">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path d="M12 11 L12 17"/><circle cx="12" cy="7.5" r="0.6" fill="currentColor"/></svg>' +
    "</button></div>" +
    '<div class="intro-tip" id="introTip" hidden><p>' + coll.intro + "</p></div>";
  sheet.appendChild(head);

  const infoBtn = document.getElementById("infoBtn");
  const introTip = document.getElementById("introTip");
  infoBtn.addEventListener("mouseenter", () => { introTip.hidden = false; });
  infoBtn.addEventListener("mouseleave", () => { introTip.hidden = true; });
  infoBtn.addEventListener("click", (e) => { e.stopPropagation(); introTip.hidden = !introTip.hidden; });
  document.addEventListener("click", (e) => {
    if (!introTip.hidden && !introTip.contains(e.target) && e.target !== infoBtn) introTip.hidden = true;
  });

  const grid = document.createElement("div");
  grid.className = "sheet-grid";
  sheet.appendChild(grid);

  // Desktop grid-size slider: default / 5-across / 3-across
  const sizer = document.createElement("div");
  sizer.className = "grid-sizer";
  sizer.innerHTML = '<input type="range" id="gridSize" min="0" max="2" step="1" value="0" aria-label="Thumbnail size">';
  document.body.appendChild(sizer);
  const sizeInput = sizer.querySelector("input");
  function applySize(v) {
    grid.classList.toggle("size-5", v === 1);
    grid.classList.toggle("size-3", v === 2);
    try { localStorage.setItem("lukeart-grid-size", String(v)); } catch (e) {}
  }
  sizeInput.addEventListener("input", () => applySize(parseInt(sizeInput.value, 10)));
  try {
    const saved = parseInt(localStorage.getItem("lukeart-grid-size"), 10);
    if (saved === 1 || saved === 2) { sizeInput.value = String(saved); applySize(saved); }
  } catch (e) {}

  // Build the grid in chunks so the first rows paint immediately,
  // even for the 686-photo Archive.
  let gi = 0;
  function buildGridChunk() {
    const frag = document.createDocumentFragment();
    const end = Math.min(gi + 60, coll.images.length);
    for (; gi < end; gi++) {
      const k = gi;
      const im = coll.images[k];
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = im.video ? "cell is-video" : "cell";
      const img = document.createElement("img");
      img.src = thumbSmSrc(im.src);
      img.srcset = thumbSmSrc(im.src) + " 240w, " + thumbSrc(im.src) + " 440w";
      img.sizes = "(max-width: 720px) 28vw, 160px";
      img.alt = im.alt || "";
      img.loading = "lazy";
      img.decoding = "async";
      cell.appendChild(img);
      const tag = document.createElement("span");
      tag.className = "cell-tag";
      tag.textContent = tagFor(im);
      cell.appendChild(tag);
      cell.addEventListener("click", () => openCarousel(k));
      frag.appendChild(cell);
    }
    grid.appendChild(frag);
    if (gi < coll.images.length) setTimeout(buildGridChunk, 0);
  }
  buildGridChunk();

  /* ---------- carousel (built only when first opened) ---------- */

  const slides = [];
  const thumbs = [];
  let built = false;
  let stripObserver = null;

  function buildCarousel() {
    if (built) return;
    built = true;

    const sFrag = document.createDocumentFragment();
    for (const im of coll.images) {
      const s = document.createElement("div");
      s.className = "slide";
      if (im.video) {
        const v = document.createElement("video");
        v.dataset.src = im.video;
        v.controls = true;
        v.playsInline = true;
        v.preload = "none";
        v.poster = thumbSrc(im.video);
        s.appendChild(v);
      } else {
        const img = document.createElement("img");
        img.dataset.src = im.src;
        img.alt = im.alt || "";
        s.appendChild(img);
      }
      sFrag.appendChild(s);
      slides.push(s);
    }
    stage.appendChild(sFrag);

    // Strip thumbs load only as they scroll into view.
    stripObserver = ("IntersectionObserver" in window)
      ? new IntersectionObserver((entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const img = e.target.querySelector("img[data-src]");
            if (img) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
            stripObserver.unobserve(e.target);
          }
        }, { root: strip, rootMargin: "400px" })
      : null;

    const tFrag = document.createDocumentFragment();
    coll.images.forEach((im, k) => {
      const t = document.createElement("button");
      t.type = "button";
      t.className = "strip-thumb";
      const img = document.createElement("img");
      img.dataset.src = thumbSmSrc(im.src);
      img.alt = "";
      img.decoding = "async";
      t.appendChild(img);
      t.addEventListener("click", () => show(k));
      tFrag.appendChild(t);
      thumbs.push(t);
      if (stripObserver) stripObserver.observe(t);
    });
    strip.appendChild(tFrag);

    if (!stripObserver) {
      thumbs.forEach((t) => {
        const img = t.querySelector("img[data-src]");
        if (img) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
      });
    }
  }

  /* ---------- zoom (carousel, desktop) ---------- */

  const zoomer = document.createElement("div");
  zoomer.className = "zoom-sizer";
  zoomer.innerHTML = '<input type="range" id="zoomLevel" min="100" max="300" step="2" value="100" aria-label="Zoom">';
  document.body.appendChild(zoomer);
  const zoomInput = zoomer.querySelector("input");

  let zoom = 1, panX = 0, panY = 0;

  function currentMedia() {
    const s = slides[i];
    return s && s.querySelector("img, video");
  }

  function applyZoom() {
    const m = currentMedia();
    if (!m) return;
    // Keep the pan within the zoomed image.
    const limX = (m.clientWidth * (zoom - 1)) / 2;
    const limY = (m.clientHeight * (zoom - 1)) / 2;
    panX = Math.max(-limX, Math.min(limX, panX));
    panY = Math.max(-limY, Math.min(limY, panY));
    m.style.transform = zoom > 1
      ? "translate(" + panX + "px," + panY + "px) scale(" + zoom + ")"
      : "";
    slides[i].classList.toggle("zoomed", zoom > 1);
  }

  function resetZoom() {
    if (zoom !== 1 || panX || panY) {
      const m = currentMedia();
      if (m) m.style.transform = "";
      if (slides[i]) slides[i].classList.remove("zoomed", "panning");
    }
    zoom = 1; panX = 0; panY = 0;
    zoomInput.value = "100";
  }

  zoomInput.addEventListener("input", () => {
    zoom = parseInt(zoomInput.value, 10) / 100;
    applyZoom();
  });
  // Arrow keys always change photos, never nudge the slider.
  zoomInput.addEventListener("keydown", (e) => e.preventDefault());
  zoomInput.addEventListener("pointerup", () => zoomInput.blur());

  // Drag to pan while zoomed in.
  let panStart = null;
  stage.addEventListener("pointerdown", (e) => {
    if (zoom <= 1) return;
    const m = currentMedia();
    if (!m || e.target !== m) return;
    panStart = { x: e.clientX - panX, y: e.clientY - panY };
    slides[i].classList.add("panning");
    e.preventDefault();
  });
  window.addEventListener("pointermove", (e) => {
    if (!panStart) return;
    panX = e.clientX - panStart.x;
    panY = e.clientY - panStart.y;
    applyZoom();
  });
  window.addEventListener("pointerup", () => {
    panStart = null;
    if (slides[i]) slides[i].classList.remove("panning");
  });

  /* ---------- state ---------- */

  let i = 0;
  let inCarousel = false;

  function hydrate(k) {
    // Load only the current slide's media and its neighbors.
    const s = slides[(k + slides.length) % slides.length];
    const m = s && s.querySelector("img[data-src], video[data-src]");
    if (m) { m.src = m.dataset.src; m.removeAttribute("data-src"); }
  }

  function show(n) {
    resetZoom();
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.classList.toggle("current", k === i);
      if (k !== i) { const v = s.querySelector("video"); if (v && !v.paused) v.pause(); }
    });
    thumbs.forEach((t, k) => t.classList.toggle("current", k === i));
    hydrate(i); hydrate(i + 1); hydrate(i - 1);
    counter.textContent = (i + 1) + " / " + coll.images.length;
    const cur = thumbs[i];
    if (cur) cur.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }

  function openCarousel(n) {
    buildCarousel();
    inCarousel = true;
    body.classList.add("mode-carousel");
    show(n);
  }

  function backToSheet() {
    resetZoom();
    inCarousel = false;
    body.classList.remove("mode-carousel");
    window.scrollTo(0, 0);
  }

  document.getElementById("nextBtn").addEventListener("click", () => show(i + 1));
  document.getElementById("prevBtn").addEventListener("click", () => show(i - 1));
  backBtn.addEventListener("click", backToSheet);
  document.getElementById("closeBtn").addEventListener("click", backToSheet);

  // Swipe to change slides (mobile)
  let touchX = null, touchY = null;
  stage.addEventListener("touchstart", (e) => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (touchX === null || !inCarousel) { touchX = null; return; }
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (zoom === 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!inCarousel) {
      if (e.key === "Escape") location.href = "index.html";
      return;
    }
    if (e.key === "ArrowRight") show(i + 1);
    else if (e.key === "ArrowLeft") show(i - 1);
    else if (e.key === "Escape") backToSheet();
  });

  counter.textContent = coll.images.length + " photographs";

  // Deep link (e.g. from search): ?i=N opens the carousel at that photo.
  const deep = parseInt(new URLSearchParams(location.search).get("i"), 10);
  if (!isNaN(deep) && deep >= 0 && deep < coll.images.length) openCarousel(deep);
})();
