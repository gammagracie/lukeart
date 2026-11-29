(function () {
  const slug = new URLSearchParams(location.search).get("c");
  const coll = COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];

  document.title = coll.title + " – Luke Mathews";
  document.getElementById("crumb").textContent = " › " + coll.title;

  const stage = document.getElementById("stage");
  const counter = document.getElementById("counter");
  const slides = [];

  // Slide 0: intro
  const intro = document.createElement("div");
  intro.className = "slide intro";
  intro.innerHTML =
    '<div class="intro-title">' + coll.title + "</div>" +
    '<p class="intro-text">' + coll.intro + "</p>" +
    '<button class="continue-btn" type="button">Continue <span aria-hidden="true">&rarr;</span></button>';
  stage.appendChild(intro);
  slides.push(intro);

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

  let i = 0;
  function hydrate(k) {
    // Load only the current slide's image and its neighbors.
    const s = slides[(k + slides.length) % slides.length];
    const img = s && s.querySelector("img[data-src]");
    if (img) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
  }
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("current", k === i));
    hydrate(i); hydrate(i + 1); hydrate(i - 1);
    counter.textContent = i === 0 ? coll.images.length + " photographs" : i + " / " + coll.images.length;
  }

  document.getElementById("nextBtn").addEventListener("click", () => show(i + 1));
  document.getElementById("prevBtn").addEventListener("click", () => show(i - 1));
  intro.querySelector(".continue-btn").addEventListener("click", () => show(1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(i + 1);
    else if (e.key === "ArrowLeft") show(i - 1);
    else if (e.key === "Escape") location.href = "index.html";
  });

  show(0);
})();
