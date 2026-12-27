/* ==========================================================================
   SOFTTECH GROUP OF TECHNOLOGIES — Central Editable Site Config
   Change contact details, WhatsApp number, social links, founder bio notes,
   and form endpoint here instead of editing every HTML page.
   ========================================================================== */

window.SOFTTECH_CONFIG = {
  companyName: "SOFTTECH GROUP OF TECHNOLOGIES",
  tagline: "Empowering Innovation. Building Digital Futures.",
  location: "Varanasi, Uttar Pradesh, India",
  email: "info@yourdomain.com",
  phoneDisplay: "+91-XXXXXXXXXX",
  whatsappNumber: "91XXXXXXXXXX", // Digits only, e.g. 919876543210
  socials: "LinkedIn · Instagram · YouTube · X",
  assets: {
    logo: "assets/images/softtech-logo.jpg",
    founderPhoto: "assets/images/founder-diya.jpg"
  },
  // Optional: set to a Netlify Forms / Formspree / custom backend URL when ready
  formEndpoint: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SOFTTECH_CONFIG;
  if (!cfg) return;

  // Update WhatsApp floating button if configured
  const waBtn = document.querySelector(".floating-whatsapp");
  if (waBtn && cfg.whatsappNumber && !cfg.whatsappNumber.includes("X")) {
    waBtn.href = `https://wa.me/${cfg.whatsappNumber}`;
  }

  // Update placeholder contact & social slots if marked with data-config
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key === "email" && cfg.email) el.textContent = `Email: ${cfg.email}`;
    if (key === "phone" && cfg.phoneDisplay) el.textContent = `Phone: ${cfg.phoneDisplay}`;
    if (key === "whatsapp" && cfg.phoneDisplay) el.textContent = `WhatsApp: ${cfg.phoneDisplay}`;
    if (key === "socials" && cfg.socials) el.textContent = `Social: ${cfg.socials}`;
  });
});
