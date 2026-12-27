window.SOFTTECH_CONFIG = {
  companyName: "SOFTTECH GROUP OF TECHNOLOGIES",
  tagline: "Empowering Innovation. Building Digital Futures.",
  location: "Varanasi, Uttar Pradesh, India",
  email: "softtechnologiesvns06@gmail.com",
  phoneDisplay: "6387941067",
  whatsappNumber: "916387941067",
  // Add your secure form/API endpoint here when your lead system is ready.\n  formEndpoint: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SOFTTECH_CONFIG;
  if (!cfg) return;
  const waBtn = document.querySelector(".floating-whatsapp");
  if (waBtn && cfg.whatsappNumber) waBtn.href = `https://wa.me/${cfg.whatsappNumber}`;
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key === "email") el.textContent = `Email: ${cfg.email}`;
    if (key === "phone") el.textContent = `Phone: ${cfg.phoneDisplay}`;
    if (key === "whatsapp") el.textContent = `WhatsApp: ${cfg.phoneDisplay}`;
  });
});
