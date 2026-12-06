(() => {
  "use strict";

  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const backdrop = document.getElementById("menu-backdrop");
  const header = document.querySelector(".header");

  const isMobile = () => window.matchMedia("(max-width: 760px)").matches;

  function setMenu(open) {
    if (!burger || !nav) return;
    const shouldOpen = Boolean(open && isMobile());
    burger.setAttribute("aria-expanded", String(shouldOpen));
    burger.setAttribute("aria-label", shouldOpen ? "Закрыть меню" : "Открыть меню");
    nav.classList.toggle("open", shouldOpen);
    backdrop?.classList.toggle("visible", shouldOpen);
    document.body.classList.toggle("menu-open", shouldOpen);
    if (backdrop) backdrop.setAttribute("aria-hidden", String(!shouldOpen));
  }

  burger?.addEventListener("click", () => {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  backdrop?.addEventListener("click", () => setMenu(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (!isMobile()) setMenu(false);
  }, { passive: true });

  // Header depth on scroll.
  const bar = document.getElementById("progress");
  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 12);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    }
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Scroll reveal, with a graceful fallback for older browsers.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Auto-fill the requested service from service-card links.
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const serviceSelect = document.getElementById("f-service");
      if (serviceSelect) serviceSelect.value = link.dataset.service || "";
    });
  });

  // Keep the copyright year current.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Front-end form validation only. The original page has no backend endpoint.
  const form = document.getElementById("booking-form");
  const success = document.getElementById("form-success");
  const error = document.getElementById("form-error");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("f-name")?.value.trim();
    const phone = document.getElementById("f-phone")?.value.trim();
    const service = document.getElementById("f-service")?.value.trim();

    if (success) success.hidden = true;
    if (error) error.hidden = true;

    if (!name || !phone || !service) {
      if (error) error.hidden = false;
      return;
    }

    // Do not imply a server submission: this is a local demo confirmation.
    if (success) success.hidden = false;
    form.reset();
  });
})();