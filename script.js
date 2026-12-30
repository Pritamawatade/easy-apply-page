/* Quick Job Apply Autofill — landing page interactions */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Nav: shadow on scroll + mobile menu ---------- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("mobile-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("mobile-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Hero demo: form fills itself, then loops ---------- */
  var fields = Array.prototype.slice.call(document.querySelectorAll(".demo-field[data-fill]"));
  var toast = document.getElementById("demoToast");

  var samples = [
    "Pritam Awatade",
    "pritamawatade.work@gmail.com",
    "+91 98765 43210",
    "I'm excited to apply for the Software Engineer role. Over the past 6 years I've built and shipped products used by millions, and I care deeply about clean code and fast, reliable systems."
  ];
  // File field (index 3) is pre-filled; map samples onto the typed fields.
  var typedFields = fields.filter(function (_, i) { return i !== 3; });

  var fieldIndex = 0;
  var charIndex = 0;

  function typeNext() {
    if (fieldIndex >= typedFields.length) {
      // All filled — show toast, pause, then reset and loop.
      toast.classList.add("show");
      setTimeout(reset, 3200);
      return;
    }

    var field = typedFields[fieldIndex];
    var input = field.querySelector(".demo-input");
    var textEl = field.querySelector(".field-text");
    var text = samples[fieldIndex] || "";

    if (charIndex === 0) {
      input.classList.add("typing");
    }

    if (charIndex < text.length) {
      textEl.textContent = text.slice(0, charIndex + 1);
      charIndex++;
      // Faster for short fields, slower for the cover letter.
      var delay = text.length > 80 ? 14 : text.length > 30 ? 24 : 38;
      setTimeout(typeNext, delay + Math.random() * 20);
    } else {
      input.classList.remove("typing");
      input.classList.add("filled");
      fieldIndex++;
      charIndex = 0;
      setTimeout(typeNext, 260);
    }
  }

  function reset() {
    toast.classList.remove("show");
    typedFields.forEach(function (field) {
      var input = field.querySelector(".demo-input");
      input.classList.remove("typing", "filled");
      field.querySelector(".field-text").textContent = "";
    });
    fieldIndex = 0;
    charIndex = 0;
    setTimeout(typeNext, 500);
  }

  if (!reducedMotion) {
    // Small delay so the animation doesn't start before first paint.
    setTimeout(typeNext, 600);
  } else {
    // Static end state for reduced-motion users.
    typedFields.forEach(function (field, i) {
      field.querySelector(".demo-input").classList.add("filled");
      field.querySelector(".field-text").textContent = samples[i] || "";
    });
    toast.classList.add("show");
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(
    ".step, .features li, .privacy-card, .privacy-copy, .install-steps, .section-head, .action-points li, .popup-window"
  );

  if ("IntersectionObserver" in window && !reducedMotion) {
    revealEls.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();
