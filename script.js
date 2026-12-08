// Cherry Fashion Hub - interactions

document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Mobile menu open / close
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

// Header shadow after scrolling
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

// Fade-in on scroll
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 90 + "ms";
    io.observe(el);
  });
} else {
  items.forEach(el => el.classList.add("show"));
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
