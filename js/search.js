// Search the photographs by their descriptions (alt text) and collection names.
(function () {
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  const grid = document.getElementById("resultsGrid");
  const empty = document.getElementById("searchEmpty");
  const index = document.getElementById("collectionIndex");
  const label = document.getElementById("indexLabel");
  if (!input) return;

  // Flat index of every photo on the site, Archive included.
  const PHOTOS = [];
  for (const c of COLLECTIONS) {
    c.images.forEach((im, k) => {
      PHOTOS.push({
        src: im.src,
        alt: im.alt || "",
        slug: c.slug,
        title: c.title,
        idx: k,
        hay: ((im.alt || "") + " " + c.title + " " + (c.tags || "")).toLowerCase(),
      });
    });
  }

  function thumbSrc(src) {
    return "images/thumbs/" + src.split("/").pop().replace(/\.mp4$/, ".jpg");
  }

  function render(q) {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      results.hidden = true;
      empty.hidden = true;
      index.style.display = "";
      label.textContent = "";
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
      const sm = "images/thumbs-sm/" + p.src.split("/").pop().replace(/\.mp4$/, ".jpg");
      img.src = sm;
      img.srcset = sm + " 240w, " + thumbSrc(p.src) + " 440w";
      img.sizes = "(max-width: 720px) 28vw, 160px";
      img.alt = p.alt;
      img.loading = "lazy";
      img.decoding = "async";
      a.appendChild(img);
      grid.appendChild(a);
    }
  }

  // Magnifier icon in the nav shows/hides the search field.
  const bar = document.querySelector(".search-bar");
  const toggle = document.getElementById("searchToggle");
  function openSearch() {
    document.body.classList.remove("nav-open");
    bar.hidden = false;
    input.focus();
  }
  if (toggle) {
    toggle.addEventListener("click", () => {
      if (bar.hidden) { openSearch(); }
      else { bar.hidden = true; input.value = ""; render(""); }
    });
  }
  if (new URLSearchParams(location.search).get("search")) openSearch();

  let t;
  input.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => render(input.value), 120);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { input.value = ""; render(""); input.blur(); }
  });
})();
