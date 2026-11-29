// Version toggle: Figtree (v1) <-> New Yorker (v2). Persists per browser.
(function () {
  function current() {
    return document.documentElement.dataset.font === "ny" ? "ny" : "figtree";
  }
  function apply(v) {
    document.documentElement.dataset.font = v;
    try { localStorage.setItem("lukeart-font", v); } catch (e) {}
    var b = document.getElementById("fontToggle");
    if (b) b.textContent = v === "ny" ? "V1 Figtree" : "V2 New Yorker";
  }
  var btn = document.createElement("button");
  btn.id = "fontToggle";
  btn.className = "font-toggle";
  btn.type = "button";
  btn.addEventListener("click", function () {
    apply(current() === "ny" ? "figtree" : "ny");
  });
  var nav = document.querySelector(".site-nav");
  if (nav) nav.appendChild(btn);
  apply(current());
})();
