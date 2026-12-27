
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector('form[data-validate="true"]');

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Get Cloudflare Turnstile verification token
    const captchaInput = form.querySelector(
      'input[name="cf-turnstile-response"]'
    );

    const captchaToken = captchaInput?.value?.trim();

    if (!captchaToken) {
      alert("Please complete the security verification first.");
      return;
    }

    const name = document.getElementById("lead-name").value.trim();
    const email = document.getElementById("lead-email").value.trim();
    const phone = document.getElementById("lead-phone").value.trim();
    const interest = document.getElementById("lead-interest").value;
    const message = document.getElementById("lead-message").value.trim();

    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');

    button.disabled = true;
    button.textContent = "Submitting...";

    if (status) {
      status.textContent = "Verifying security and saving your enquiry...";
      status.style.color = "#2563eb";
    }

    try {
      const response = await fetch(
        `${SUPABASE_URL}/functions/v1/save-enquiry`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_PUBLISHABLE_KEY
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            interest,
            message,
            captchaToken
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Enquiry could not be saved.");
      }

      const whatsappMessage =
`NEW WEBSITE ENQUIRY

Company: SOFTTECH GROUP OF TECHNOLOGIES

Customer Name: ${name}
Email: ${email}
Phone: ${phone}

Interested In: ${interest}

Message:
${message}

Source: Website Contact Form`;

      const whatsappURL =
        `https://wa.me/916387941067?text=${encodeURIComponent(whatsappMessage)}`;

      if (status) {
        status.textContent =
          "Enquiry saved successfully! Opening WhatsApp...";
        status.style.color = "#16a34a";
      }

      window.open(whatsappURL, "_blank");

      form.reset();

      if (window.turnstile) {
        window.turnstile.reset();
      }

    } catch (error) {
      console.error("Enquiry submission error:", error);

      if (status) {
        status.textContent =
          "Enquiry failed. Please verify CAPTCHA again and retry.";
        status.style.color = "#dc2626";
      }

      if (window.turnstile) {
        window.turnstile.reset();
      }

    } finally {
      button.disabled = false;
      button.textContent = "Submit Inquiry";
    }
  });
});
