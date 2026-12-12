
// Update these with your real contact details.
const MOHATECH_EMAIL = "hello@mohatech.com";
const MOHATECH_WHATSAPP = "254700000000"; // Country code + number, no + sign.

document.getElementById("year").textContent = new Date().getFullYear();

// Contact links
document.getElementById("emailLink").href = `mailto:${MOHATECH_EMAIL}`;
document.getElementById("emailLink").textContent = MOHATECH_EMAIL;

document.getElementById("whatsappLink").href = `https://wa.me/${MOHATECH_WHATSAPP}`;

document.querySelectorAll(".whatsapp-float, .social-links a[aria-label='WhatsApp']").forEach(link => {
  link.href = `https://wa.me/${MOHATECH_WHATSAPP}`;
});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Three color themes
const themes = [
  { accent: "#ff9d00", second: "#ffd166" },
  { accent: "#28a8ff", second: "#8be9ff" },
  { accent: "#b66cff", second: "#ff79c6" }
];

let currentTheme = 0;

document.getElementById("themeButton").addEventListener("click", () => {
  currentTheme = (currentTheme + 1) % themes.length;
  document.documentElement.style.setProperty("--accent", themes[currentTheme].accent);
  document.documentElement.style.setProperty("--accent2", themes[currentTheme].second);
});

// Language switch
const languageSelect = document.getElementById("language");

languageSelect.addEventListener("change", () => {
  const language = languageSelect.value;

  document.querySelectorAll("[data-en][data-so]").forEach(element => {
    element.innerHTML = element.dataset[language];
  });

  document.documentElement.lang = language;
});

// Scroll progress and back-to-top
const progress = document.getElementById("progress");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  progress.style.width = percentage + "%";
  backTop.style.display = window.scrollY > 500 ? "block" : "none";
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Reveal animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

// Contact form: opens email app with enquiry details
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`MOHATECH Project Enquiry - ${service}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`
  );

  window.location.href = `mailto:${MOHATECH_EMAIL}?subject=${subject}&body=${body}`;
});
