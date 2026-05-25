/* =========================================================
  Hostim Landing Page Scripts (Vanilla JS)
========================================================= */

(() => {
  "use strict";

  // =========================
  // Helpers
  // =========================
  const pad2 = (n) => String(n).padStart(2, "0");

  // =========================
  // Dynamic Year
  // =========================
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // =========================
  // "Now" date text (Security panel)
  // =========================
  const nowDateEl = document.querySelector("[data-now-date]");
  if (nowDateEl) {
    const d = new Date();
    nowDateEl.textContent = d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  // =========================
  // Announcement bar close
  // =========================
  const topbar = document.querySelector(".topbar");
  const topbarClose = document.querySelector(".topbar__close");
  if (topbar && topbarClose) {
    topbarClose.addEventListener("click", () => {
      topbar.style.display = "none";
    });
  }

  // =========================
  // Countdown timer (Announcement bar)
  // - Set target date in HTML: data-countdown="YYYY-MM-DDTHH:mm:ssZ"
  // =========================
  const countdown = document.querySelector(".countdown[data-countdown]");
  if (countdown) {
    const targetRaw = countdown.getAttribute("data-countdown");
    const targetDate = targetRaw ? new Date(targetRaw) : null;

    const updateCountdown = () => {
      if (!targetDate || Number.isNaN(targetDate.getTime())) return;

      const now = new Date();
      const diffMs = targetDate.getTime() - now.getTime();
      const clamped = Math.max(0, diffMs);

      const totalSeconds = Math.floor(clamped / 1000);
      const days = Math.floor(totalSeconds / (3600 * 24));
      const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
      const mins = Math.floor((totalSeconds % 3600) / 60);
      const secs = totalSeconds % 60;

      const set = (key, value) => {
        const el = countdown.querySelector(`[data-cd="${key}"]`);
        if (el) el.textContent = key === "days" ? String(value) : pad2(value);
      };

      set("days", days);
      set("hours", hours);
      set("mins", mins);
      set("secs", secs);
    };

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  // =========================
  // Bootstrap-like form validation (no extra libs)
  // =========================
  const forms = document.querySelectorAll(".needs-validation");
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add("was-validated");
      },
      false
    );
  });

  // =========================
  // Collapse navbar on link click (mobile)
  // =========================
  const navCollapse = document.getElementById("mainNav");
  if (navCollapse) {
    const navLinks = navCollapse.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const isShown = navCollapse.classList.contains("show");
        if (!isShown) return;

        // Use Bootstrap's Collapse if available (via bundle)
        const bsCollapse = window.bootstrap?.Collapse?.getOrCreateInstance(navCollapse);
        bsCollapse?.hide();
      });
    });
  }

  // =========================
  // Fade-up reveal on scroll (IntersectionObserver)
  // - CSS: .reveal-up + .is-visible
  // =========================
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const candidates = document.querySelectorAll(
      [
        ".mini-card",
        ".plan-card",
        ".feature-card",
        ".price-card",
        ".blog-card",
        ".testimonial",
        ".builder-card",
        ".info-card",
        ".bullet-card",
        ".security-panel",
      ].join(",")
    );

    const revealEls = Array.from(candidates).filter((el) => el instanceof HTMLElement);
    revealEls.forEach((el) => {
      el.classList.add("reveal-up", "lift-hover");
    });

    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    // Fallback: ensure content is visible even without IO or with reduced motion
    document.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("is-visible"));
  }
})();
