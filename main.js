document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Show loading state
      formStatus.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Sending your message...';
      formStatus.className = "form-status loading";
      formStatus.style.display = "block";

      // Collect form data
      const formData = new FormData(contactForm);
      const name = formData.get("name");

      // Send form data
      fetch("send_email.php", {
        method: "POST",
        body: formData,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          if (data.success) {
            // Show success message
            formStatus.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <strong>Thank you, ${name}!</strong> Your message has been sent successfully. I'll get back to you soon.
          `;
            formStatus.className = "form-status success";
            contactForm.reset();
          } else {
            throw new Error(data.message || "Failed to send message");
          }
        })
        .catch((error) => {
          console.error("Error:", error);
          // Show error message
          formStatus.innerHTML = `
          <i class="fas fa-exclamation-circle"></i>
          <strong>Error:</strong> ${
            error.message ||
            "There was a problem sending your message. Please try again later."
          }
        `;
          formStatus.className = "form-status error";
        })
        .finally(() => {
          // Auto-hide after 5 seconds
          // setTimeout(() => {
          //   formStatus.style.opacity = "0";
          //   setTimeout(() => {
          //     formStatus.style.display = "none";
          //     formStatus.style.opacity = "1";
          //   }, 500);
          // }, 5000);
          setTimeout(() => {
            formStatus.style.opacity = "0";

            // Wait for the transition to finish (match your CSS transition time)
            setTimeout(() => {
              formStatus.style.display = "none";
              formStatus.className = "form-status"; // Reset class if needed
              formStatus.innerHTML = ""; // Optional: clear message
              formStatus.style.opacity = "1"; // Reset for next use
            }, 500); // This delay should match the CSS transition duration
          }, 5000);
        });
    });
  }
});
