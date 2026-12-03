/**
 * Portfolio interactivity:
 * 1. Light / Dark theme toggle with localStorage persistence
 * 2. Accessible mobile navigation drawer
 * 3. Interactive Trading Card Pack rip-open + Re-wrap
 * 4. Pokémon-style 3D card flip (front overview <-> back case study)
 * 5. Smooth scroll-squish animation across sections
 * 6. Current year in footer
 */
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var menuBtn = document.getElementById("mobile-menu-toggle");
  var mobileDrawer = document.getElementById("mobile-drawer");
  var yearEl = document.getElementById("current-year");

  /* ------------------------------------------------------------------------
     1. Theme Toggle
     ------------------------------------------------------------------------ */
  function syncThemeButton(theme) {
    if (!themeBtn) return;
    var isDark = theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  var initialTheme = root.getAttribute("data-theme") || "dark";
  syncThemeButton(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      syncThemeButton(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    var mobileLinks = mobileDrawer.querySelectorAll("a");
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener("click", function () {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Independent Project Trading Card Packs (Per-Slot Open + Re-wrap)
     ------------------------------------------------------------------------ */
  var slots = document.querySelectorAll(".project-slot");
  var rewrapBtn = document.getElementById("rewrap-pack-btn");
  var cards = document.querySelectorAll(".tcg-card");

  function syncRewrapButton() {
    if (!rewrapBtn) return;
    var anyOpened = false;
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].getAttribute("data-opened") === "true") {
        anyOpened = true;
        break;
      }
    }
    rewrapBtn.hidden = !anyOpened;
  }

  for (var s = 0; s < slots.length; s++) {
    (function (slot) {
      var pack = slot.querySelector(".card-pack");
      var tearBtn = slot.querySelector(".pack-tear-strip");
      var card = slot.querySelector(".tcg-card");

      if (!pack || !tearBtn || !card) return;

      tearBtn.addEventListener("click", function () {
        if (pack.getAttribute("data-state") === "opening") return;
        pack.setAttribute("data-state", "opening");

        window.setTimeout(function () {
          pack.hidden = true;
          card.hidden = false;
          card.classList.remove("is-revealed");
          void card.offsetWidth;
          card.classList.add("is-revealed");
          slot.setAttribute("data-opened", "true");
          syncRewrapButton();
        }, 340);
      });
    })(slots[s]);
  }

  function rewrapAllPacks() {
    var openedSlots = [];
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].getAttribute("data-opened") === "true") {
        openedSlots.push(slots[i]);
      }
    }
    if (!openedSlots.length) return;

    if (rewrapBtn) rewrapBtn.disabled = true;

    for (var j = 0; j < openedSlots.length; j++) {
      (function (slot) {
        var pack = slot.querySelector(".card-pack");
        var card = slot.querySelector(".tcg-card");
        var inner = slot.querySelector(".tcg-card-inner");

        if (card) {
          card.setAttribute("data-flipped", "false");
          card.classList.remove("is-revealed");
          card.classList.add("is-repacking");
        }
        if (inner) {
          inner.setAttribute("aria-pressed", "false");
        }

        window.setTimeout(function () {
          if (card) {
            card.classList.remove("is-repacking");
            card.hidden = true;
          }
          if (pack) {
            pack.setAttribute("data-state", "repacking");
            pack.hidden = false;
            window.setTimeout(function () {
              pack.setAttribute("data-state", "wrapped");
            }, 380);
          }
          slot.setAttribute("data-opened", "false");
          syncRewrapButton();
          if (rewrapBtn) rewrapBtn.disabled = false;
        }, 320);
      })(openedSlots[j]);
    }
  }

  if (rewrapBtn) {
    rewrapBtn.addEventListener("click", rewrapAllPacks);
  }

  /* ------------------------------------------------------------------------
     4. Pokémon-Style 3D Card Flip + Pointer Liquid-Chrome Sheen
     ------------------------------------------------------------------------ */
  for (var c = 0; c < cards.length; c++) {
    (function (card) {
      var inner = card.querySelector(".tcg-card-inner");
      if (!inner) return;

      function toggleFlip() {
        var isFlipped = card.getAttribute("data-flipped") === "true";
        var next = !isFlipped;
        card.setAttribute("data-flipped", String(next));
        inner.setAttribute("aria-pressed", String(next));
      }

      inner.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        toggleFlip();
      });

      inner.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("a")) return;
          e.preventDefault();
          toggleFlip();
        }
      });

      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", x.toFixed(1) + "%");
        card.style.setProperty("--my", y.toFixed(1) + "%");
      });
    })(cards[c]);
  }

  var shineTargets = document.querySelectorAll(
    ".hero-chrome-card, .skill-group, .about-facts, .resume-card, .contact-card"
  );
  for (var sh = 0; sh < shineTargets.length; sh++) {
    (function (el) {
      el.addEventListener("mousemove", function (e) {
        var rect = el.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--mx", x.toFixed(1) + "%");
        el.style.setProperty("--my", y.toFixed(1) + "%");
      });
    })(shineTargets[sh]);
  }

  /* ------------------------------------------------------------------------
     5. Smooth Scroll-Squish Animation
     ------------------------------------------------------------------------ */
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    var squishSections = document.querySelectorAll(".squish-section");
    var lastScrollY = window.scrollY;
    var targetSquish = 0;
    var currentSquish = 0;
    var rafId = null;

    function animateSquish() {
      currentSquish += (targetSquish - currentSquish) * 0.14;
      targetSquish *= 0.84;

      var scaleY = 1 - currentSquish;
      var scaleX = 1 + currentSquish * 0.45;

      for (var i = 0; i < squishSections.length; i++) {
        if (Math.abs(currentSquish) < 0.0005) {
          squishSections[i].style.transform = "";
        } else {
          squishSections[i].style.transform =
            "scale(" + scaleX.toFixed(4) + ", " + scaleY.toFixed(4) + ")";
        }
      }

      if (Math.abs(currentSquish) > 0.0005 || Math.abs(targetSquish) > 0.0005) {
        rafId = window.requestAnimationFrame(animateSquish);
      } else {
        rafId = null;
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        var nowY = window.scrollY;
        var delta = Math.abs(nowY - lastScrollY);
        lastScrollY = nowY;

        // Clamp max squish to a subtle, tactile 3.5% vertical compression
        var impulse = Math.min(delta / 900, 0.035);
        if (impulse > targetSquish) {
          targetSquish = impulse;
        }

        if (!rafId) {
          rafId = window.requestAnimationFrame(animateSquish);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     6. Footer Year
     ------------------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
