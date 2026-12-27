/* ==========================================================================
   SOFTTECH GROUP OF TECHNOLOGIES — Form Validation (Front-End Only)
   NOTE: Connect these forms to a backend API or form service (e.g., Formspree,
   Netlify Forms, Web3Forms) to receive and store real submissions.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.querySelectorAll("form[data-validate='true']").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      form.querySelectorAll(".form-error").forEach((el) => (el.textContent = ""));
      const statusBox = form.querySelector(".form-status");
      if (statusBox) statusBox.classList.remove("show");

      // Required fields check
      form.querySelectorAll("[required]").forEach((field) => {
        const errorEl = field.parentElement.querySelector(".form-error");
        const val = field.value.trim();

        if (!val) {
          isValid = false;
          if (errorEl) errorEl.textContent = "This field is required.";
        } else if (field.type === "email" && !emailRegex.test(val)) {
          isValid = false;
          if (errorEl) errorEl.textContent = "Please enter a valid email address.";
        } else if (field.type === "tel" && val.replace(/\D/g, "").length < 10) {
          isValid = false;
          if (errorEl) errorEl.textContent = "Please enter a valid phone number (min 10 digits).";
        }
      });

      if (isValid && statusBox) {
        const endpoint = window.SOFTTECH_CONFIG && window.SOFTTECH_CONFIG.formEndpoint;
        if (endpoint) {
          const payload = Object.fromEntries(new FormData(form).entries());
          fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          })
            .then((res) => {
              statusBox.classList.add("show");
              statusBox.innerHTML = res.ok
                ? "<strong>Submitted:</strong> Your inquiry has been sent to the configured form endpoint."
                : "<strong>Submission Error:</strong> Could not reach the form endpoint. Please try again.";
              if (res.ok) form.reset();
            })
            .catch(() => {
              statusBox.classList.add("show");
              statusBox.innerHTML = "<strong>Network Error:</strong> Unable to send form right now.";
            });
          return;
        }
        statusBox.classList.add("show");
        statusBox.innerHTML =
          "<strong>Validation Passed (Demo Mode):</strong> Your form inputs look valid. " +
          "Because this is a static front-end website, no data has been sent or stored. " +
          "Connect this form to a backend server or a service like <strong>Netlify Forms / Formspree</strong> to receive submissions.";
        form.reset();
      }
    });
  });
});
