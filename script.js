// script.js - menu mobile + animations + active tab highlight
document.addEventListener("DOMContentLoaded", function () {
  // mobile nav toggle
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // intersection observer pour fade-in (sections .fade-in)
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".fade-in").forEach((el) => io.observe(el));

  // Highlight active nav links & tabs based on current filename
  (function highlightActive() {
    const path = location.pathname.split("/").pop() || "index.html";
    // nav links
    document.querySelectorAll("nav a.nav-link").forEach((a) => {
      const href = a.getAttribute("href").split("/").pop();
      if (href === path) a.classList.add("active-nav");
    });
    // tabs (quick access)
    document.querySelectorAll(".tabs .tab").forEach((t) => {
      const href = t.getAttribute("href")
        ? t.getAttribute("href").split("/").pop()
        : "";
      if (href === path) {
        t.classList.add("active");
      }
    });
  })();
});
