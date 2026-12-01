// Search the photographs by their descriptions (alt text) and collection names.
(function () {
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  const grid = document.getElementById("resultsGrid");
  const empty = document.getElementById("searchEmpty");
  const index = document.getElementById("collectionIndex");
  const label = document.getElementById("indexLabel");
  if (!input) return;

  // Flat index of every curated photo (skip the Archive's generic captions).
  const PHOTOS = [];
  for (const c of COLLECTIONS) {
    if (c.slug === "archive") continue;
    c.images.forEach((im, k) => {
      PHOTOS.push({
        src: im.src,
        alt: im.alt || "",
        slug: c.slug,
        title: c.title,
        idx: k,
        hay: ((im.alt || "") + " " + c.title).toLowerCase(),
      });
    });
  }

  function thumbSrc(src) {
    return "images/thumbs/" + src.split("/").pop();
  }

  function render(q) {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      results.hidden = true;
      empty.hidden = true;
      index.style.display = "";
      label.textContent = "Collections";
      return;
    }
    const hits = PHOTOS.filter((p) => terms.every((t) => p.hay.includes(t)));
    index.style.display = "none";
    results.hidden = false;
    label.textContent = hits.length
      ? hits.length + (hits.length === 1 ? " photograph" : " photographs")
      : "Search";
    empty.hidden = hits.length > 0;
    grid.innerHTML = "";
    for (const p of hits) {
      const a = document.createElement("a");
      a.className = "cell";
      a.href = "collection.html?c=" + encodeURIComponent(p.slug) + "&i=" + p.idx;
      a.title = p.alt + " (" + p.title + ")";
      const img = document.createElement("img");
      img.src = thumbSrc(p.src);
      img.alt = p.alt;
      img.loading = "lazy";
      img.decoding = "async";
      a.appendChild(img);
      grid.appendChild(a);
    }
  }

  let t;
  input.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => render(input.value), 120);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { input.value = ""; render(""); input.blur(); }
  });
})();
