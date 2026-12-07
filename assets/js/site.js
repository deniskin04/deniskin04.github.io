// Header border on scroll
(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

// Theme toggle (remembers the visitor's choice)
(function () {
  var btn = document.querySelector(".theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var root = document.documentElement;
    var current = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();

// Chart tooltips: any SVG element with data-tip
(function () {
  var tip = document.querySelector(".tip");
  if (!tip) return;
  var show = function (el, x, y) {
    tip.textContent = el.getAttribute("data-tip");
    tip.classList.add("on");
    var r = tip.getBoundingClientRect();
    var left = Math.min(window.innerWidth - r.width - 8, Math.max(8, x - r.width / 2));
    var top = y - r.height - 12;
    if (top < 8) top = y + 16;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  };
  var hide = function () { tip.classList.remove("on"); };
  document.querySelectorAll("[data-tip]").forEach(function (el) {
    el.addEventListener("mousemove", function (e) { show(el, e.clientX, e.clientY); });
    el.addEventListener("mouseleave", hide);
    el.addEventListener("focus", function () {
      var b = el.getBoundingClientRect();
      show(el, b.left + b.width / 2, b.top);
    });
    el.addEventListener("blur", hide);
  });
})();

// Contact form: submit via fetch so the visitor stays on the page
(function () {
  var form = document.querySelector("form[data-ajax]");
  if (!form) return;
  var status = form.querySelector(".form-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "Sending…";
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) {
        if (r.ok) { form.reset(); status.textContent = "Thanks! Your message was sent. I'll reply by email."; }
        else { status.textContent = "Something went wrong. Please email me directly instead."; }
      })
      .catch(function () { status.textContent = "Network error. Please email me directly instead."; });
  });
})();
