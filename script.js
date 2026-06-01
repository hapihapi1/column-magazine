const body = document.body;
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const drawer = document.querySelector("#drawer");
const drawerClose = document.querySelector(".drawer-close");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector("#search-panel");
const searchClose = document.querySelector(".search-close");
const searchInput = document.querySelector("#search");
const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll(".slide-dots button")];
const newsletterForm = document.querySelector(".newsletter-form");

let currentSlide = 0;
let slideTimer;

function setLocked() {
  body.classList.toggle(
    "is-locked",
    body.classList.contains("menu-open") || body.classList.contains("search-open"),
  );
}

function closePanels() {
  body.classList.remove("menu-open", "search-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  searchToggle?.setAttribute("aria-expanded", "false");
  setLocked();
}

function showSlide(index) {
  currentSlide = index;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("is-active", i === currentSlide));
}

function startSlides() {
  if (slides.length < 2) return;
  window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => {
    showSlide((currentSlide + 1) % slides.length);
  }, 5200);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  body.classList.remove("search-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  searchToggle?.setAttribute("aria-expanded", "false");
  setLocked();
});

drawerClose?.addEventListener("click", closePanels);

drawer?.addEventListener("click", (e) => {
  if (e.target.closest("a")) closePanels();
});

searchToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("search-open");
  body.classList.remove("menu-open");
  searchToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle?.setAttribute("aria-expanded", "false");
  setLocked();
  if (isOpen) searchInput?.focus();
});

searchClose?.addEventListener("click", closePanels);

searchPanel?.addEventListener("click", (e) => {
  if (e.target === searchPanel) closePanels();
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showSlide(i);
    startSlides();
  });
});

newsletterForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = newsletterForm.querySelector("input");
  const button = newsletterForm.querySelector("button");
  if (!input.value.trim()) { input.focus(); return; }
  button.textContent = "Subscribed";
  input.value = "";
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePanels();
});

startSlides();
