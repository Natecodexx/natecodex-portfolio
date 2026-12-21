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
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("status");
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (!status) return;

    if (submitBtn) submitBtn.disabled = true;
    status.textContent = "Sending…";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(e.target),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        e.target.reset();
        status.textContent = "Message sent! I’ll reply to your email soon.";
      } else {
        const data = await response.json().catch(() => ({}));
        status.textContent = data.errors
          ? data.errors.map((err) => err.message).join(", ")
          : "Couldn’t send right now. Please use WhatsApp below.";
      }
    } catch {
      status.textContent = "Network error. Please use WhatsApp below.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
