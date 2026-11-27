// ===== Fahmida Alom — Portfolio interactions =====

// Typing effect in the hero
const roles = [
  "CSE Student",
  "IT Support Enthusiast",
  "Senior Telesales Executive",
  "Tech Enthusiast"
];
const typedEl = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const word = roles[roleIndex];
  typedEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 45 : 95;
  if (!deleting && charIndex === word.length) { delay = 1600; deleting = true; }
  else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350; }
  charIndex += deleting ? -1 : 1;
  setTimeout(typeLoop, delay);
}
if (typedEl) typeLoop();

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
}

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 160) current = sec.id; });
  navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}, { passive: true });

// Reveal on scroll + animate language bars when visible
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      entry.target.querySelectorAll(".fill").forEach(f => { f.style.width = getComputedStyle(f).getPropertyValue("--w"); });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 3D tilt on the photo card (respects reduced motion / touch)
const card = document.getElementById("tiltCard");
const fine = window.matchMedia("(pointer: fine)").matches;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (card && fine && !reduced) {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  card.addEventListener("mouseleave", () => { card.style.transform = "rotateY(0) rotateX(0)"; });
}

// Contact form: validate, then open the visitor's mail app addressed to Fahmida
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cfName").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const subject = document.getElementById("cfSubject").value.trim() || "Portfolio contact";
    const message = document.getElementById("cfMessage").value.trim();
    const error = document.getElementById("formError");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || !message) {
      error.textContent = "Please add your name, a valid email address and a message.";
      return;
    }
    error.textContent = "";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:fahmidaalom2026@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
