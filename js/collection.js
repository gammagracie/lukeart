(function () {
  const slug = new URLSearchParams(location.search).get("c");
  const coll = COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];

  document.title = coll.title + " – Luke Mathews";
  document.getElementById("crumb").textContent = " › " + coll.title;

  const body = document.body;
  const sheet = document.getElementById("sheet");
  const stage = document.getElementById("stage");
  const strip = document.getElementById("strip");
  const counter = document.getElementById("counter");
  const backBtn = document.getElementById("backToSheet");

  function thumbSrc(src) {
    return "images/thumbs/" + src.split("/").pop();
  }

  /* ---------- contact sheet (interim screen) ---------- */

  const head = document.createElement("div");
  head.className = "sheet-head";
  head.innerHTML =
    '<div class="intro-title">' + coll.title + "</div>" +
    '<p class="intro-text">' + coll.intro + "</p>";
  sheet.appendChild(head);

  const grid = document.createElement("div");
  grid.className = "sheet-grid";
  coll.images.forEach((im, k) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cell";
    const img = document.createElement("img");
    img.src = thumbSrc(im.src);
    img.alt = im.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    cell.appendChild(img);
    cell.addEventListener("click", () => openCarousel(k));
    grid.appendChild(cell);
  });
  sheet.appendChild(grid);

  /* ---------- carousel slides ---------- */

  const slides = [];
  for (const im of coll.images) {
    const s = document.createElement("div");
    s.className = "slide";
    const img = document.createElement("img");
    img.dataset.src = im.src;
    img.alt = im.alt || "";
    s.appendChild(img);
    stage.appendChild(s);
    slides.push(s);
  }

  /* ---------- thumbnail strip ---------- */

  const thumbs = [];
  coll.images.forEach((im, k) => {
    const t = document.createElement("button");
    t.type = "button";
    t.className = "strip-thumb";
    const img = document.createElement("img");
    img.src = thumbSrc(im.src);
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    t.appendChild(img);
    t.addEventListener("click", () => show(k));
    strip.appendChild(t);
    thumbs.push(t);
  });

  /* ---------- state ---------- */

  let i = 0;
  let inCarousel = false;

  function hydrate(k) {
    // Load only the current slide's image and its neighbors.
    const s = slides[(k + slides.length) % slides.length];
    const img = s && s.querySelector("img[data-src]");
    if (img) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
  }

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("current", k === i));
    thumbs.forEach((t, k) => t.classList.toggle("current", k === i));
    hydrate(i); hydrate(i + 1); hydrate(i - 1);
    counter.textContent = (i + 1) + " / " + coll.images.length;
    const cur = thumbs[i];
    if (cur) cur.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }

  function openCarousel(n) {
    inCarousel = true;
    body.classList.add("mode-carousel");
    show(n);
  }

  function backToSheet() {
    inCarousel = false;
    body.classList.remove("mode-carousel");
    window.scrollTo(0, 0);
  }

  document.getElementById("nextBtn").addEventListener("click", () => show(i + 1));
  document.getElementById("prevBtn").addEventListener("click", () => show(i - 1));
  backBtn.addEventListener("click", backToSheet);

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
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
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
  if (!isNaN(deep) && deep >= 0 && deep < slides.length) openCarousel(deep);
})();
