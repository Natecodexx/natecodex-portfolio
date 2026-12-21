// ===== EDIT THESE =====
// WhatsApp number in international format, digits only, e.g. "2348012345678"
const WHATSAPP_NUMBER = "2349130144415";
// Paste live links here; the "View live site" link appears automatically
const DEMOS = {
  restaurant: "https://natecodex-project004.netlify.app",
  starrprep: "https://starrprep.vercel.app",
  barbershop: "https://natecodex-project003.netlify.app",
};
// ======================

const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () =>
  setMenu(!menu.classList.contains("open")),
);
menu.addEventListener("click", (e) => {
  if (e.target.matches("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// Highlight the current section in the nav
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      menu
        .querySelectorAll("a")
        .forEach((a) =>
          a.classList.toggle("active", a.hash === "#" + entry.target.id),
        );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
document.querySelectorAll("main section").forEach((s) => observer.observe(s));

// Live demo links
document.querySelectorAll("[data-demo]").forEach((link) => {
  const url = DEMOS[link.dataset.demo];
  if (url) {
    link.href = url;
    link.hidden = false;
  }
});

// WhatsApp button and contact form
document.getElementById("whatsapp").href = waLink(
  "Hi Nathaniel, I’d like a website.",
);
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("status");
  if (!WHATSAPP_NUMBER) {
    status.textContent = "Messaging isn’t set up yet. Please check back soon.";
    return;
  }
  const data = new FormData(e.target);
  const text = `Hi Nathaniel, I’m ${data.get("name")} (${data.get("email")}).\n\n${data.get("message")}`;
  status.textContent =
    "Opening WhatsApp. Press send there to deliver your message.";
  window.open(waLink(text), "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
