// Contact Form JavaScript
class ContactForm {
  constructor() {
    this.form = document.getElementById("contactForm");
    this.successMessage = document.getElementById("successMessage");
    this.successOverlay = document.getElementById("successOverlay");
    this.submitBtn = this.form.querySelector(".submit-btn");

    this.init();
  }

  init() {
    // Add event listeners
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));

    // Real-time validation
    this.addRealTimeValidation();

    // Keyboard navigation for radio buttons
    this.setupKeyboardNavigation();
  }

  handleSubmit(e) {
    e.preventDefault();

    // Clear previous errors
    this.clearAllErrors();

    // Validate all fields
    const isValid = this.validateForm();

    if (isValid) {
      this.showSuccessMessage();
    } else {
      // Focus on first error field
      this.focusFirstError();
    }
  }

  validateForm() {
    let isValid = true;

    // Validate First Name
    const firstName = this.form.querySelector("#firstName");
    if (!firstName.value.trim()) {
      this.showError("firstName-error", "This field is required");
      this.addErrorClass(firstName);
      isValid = false;
    } else {
      this.removeErrorClass(firstName);
    }

    // Validate Last Name
    const lastName = this.form.querySelector("#lastName");
    if (!lastName.value.trim()) {
      this.showError("lastName-error", "This field is required");
      this.addErrorClass(lastName);
      isValid = false;
    } else {
      this.removeErrorClass(lastName);
    }

    // Validate Email
    const email = this.form.querySelector("#email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      this.showError("email-error", "This field is required");
      this.addErrorClass(email);
      isValid = false;
    } else if (!emailRegex.test(email.value)) {
      this.showError("email-error", "Please enter a valid email address");
      this.addErrorClass(email);
      isValid = false;
    } else {
      this.removeErrorClass(email);
    }

    // Validate Query Type
    const queryType = this.form.querySelector(
      'input[name="queryType"]:checked'
    );
    if (!queryType) {
      this.showError("queryType-error", "Please select a query type");
      isValid = false;
    } else {
      this.hideError("queryType-error");
    }

    // Validate Message
    const message = this.form.querySelector("#message");
    if (!message.value.trim()) {
      this.showError("message-error", "This field is required");
      this.addErrorClass(message);
      isValid = false;
    } else {
      this.removeErrorClass(message);
    }

    // Validate Consent
    const consent = this.form.querySelector("#consent");
    if (!consent.checked) {
      this.showError(
        "consent-error",
        "To submit this form, please consent to being contacted"
      );
      isValid = false;
    } else {
      this.hideError("consent-error");
    }

    return isValid;
  }

  addRealTimeValidation() {
    // First Name
    const firstName = this.form.querySelector("#firstName");
    firstName.addEventListener("blur", () => {
      if (!firstName.value.trim()) {
        this.showError("firstName-error", "This field is required");
        this.addErrorClass(firstName);
      } else {
        this.hideError("firstName-error");
        this.removeErrorClass(firstName);
      }
    });

    // Last Name
    const lastName = this.form.querySelector("#lastName");
    lastName.addEventListener("blur", () => {
      if (!lastName.value.trim()) {
        this.showError("lastName-error", "This field is required");
        this.addErrorClass(lastName);
      } else {
        this.hideError("lastName-error");
        this.removeErrorClass(lastName);
      }
    });

    // Email
    const email = this.form.querySelector("#email");
    email.addEventListener("blur", () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        this.showError("email-error", "This field is required");
        this.addErrorClass(email);
      } else if (!emailRegex.test(email.value)) {
        this.showError("email-error", "Please enter a valid email address");
        this.addErrorClass(email);
      } else {
        this.hideError("email-error");
        this.removeErrorClass(email);
      }
    });

    // Message
    const message = this.form.querySelector("#message");
    message.addEventListener("blur", () => {
      if (!message.value.trim()) {
        this.showError("message-error", "This field is required");
        this.addErrorClass(message);
      } else {
        this.hideError("message-error");
        this.removeErrorClass(message);
      }
    });

    // Query Type
    const queryTypeInputs = this.form.querySelectorAll(
      'input[name="queryType"]'
    );
    queryTypeInputs.forEach((input) => {
      input.addEventListener("change", () => {
        this.hideError("queryType-error");
      });
    });

    // Consent
    const consent = this.form.querySelector("#consent");
    consent.addEventListener("change", () => {
      if (consent.checked) {
        this.hideError("consent-error");
      }
    });
  }

  setupKeyboardNavigation() {
    // Radio button keyboard navigation
    const radioInputs = this.form.querySelectorAll('input[name="queryType"]');
    radioInputs.forEach((input, index) => {
      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const nextIndex = (index + 1) % radioInputs.length;
          radioInputs[nextIndex].focus();
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prevIndex = index === 0 ? radioInputs.length - 1 : index - 1;
          radioInputs[prevIndex].focus();
        }
      });
    });
  }

  showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.add("show");
    }
  }

  hideError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
      errorElement.classList.remove("show");
    }
  }

  showSuccessMessage() {
    // Show overlay
    this.successOverlay.classList.add("show");
    this.successOverlay.removeAttribute("hidden");

    // Show success message
    this.successMessage.classList.add("show");
    this.successMessage.removeAttribute("hidden");

    // Focus on success message for screen readers
    this.successMessage.focus();

    // Announce success to screen readers
    this.announceToScreenReader("Form submitted successfully. Message sent!");

    // Close popup when clicking on overlay or after 5 seconds
    this.successOverlay.addEventListener("click", () =>
      this.hideSuccessMessage()
    );

    setTimeout(() => {
      this.hideSuccessMessage();
    }, 5000);
  }

  hideSuccessMessage() {
    this.successMessage.classList.remove("show");
    this.successMessage.setAttribute("hidden", "");
    this.successOverlay.classList.remove("show");
    this.successOverlay.setAttribute("hidden", "");

    // Reset form
    this.form.reset();
    this.clearAllErrors();
  }

  addErrorClass(element) {
    element.classList.add("error");
  }

  removeErrorClass(element) {
    element.classList.remove("error");
  }

  clearAllErrors() {
    const errorMessages = this.form.querySelectorAll(".error-message");
    errorMessages.forEach((error) => {
      error.classList.remove("show");
    });

    const errorInputs = this.form.querySelectorAll(".error");
    errorInputs.forEach((input) => {
      input.classList.remove("error");
    });
  }

  focusFirstError() {
    const firstError = this.form.querySelector(".error-message.show");
    if (firstError) {
      const inputId = firstError.id.replace("-error", "");
      const input = document.getElementById(inputId);
      if (input) {
        input.focus();
      }
    }
  }

  announceToScreenReader(message) {
    // Create a temporary element for screen reader announcement
    const announcement = document.createElement("div");
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("aria-atomic", "true");
    announcement.style.position = "absolute";
    announcement.style.left = "-10000px";
    announcement.style.width = "1px";
    announcement.style.height = "1px";
    announcement.style.overflow = "hidden";
    announcement.textContent = message;

    document.body.appendChild(announcement);

    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }
}

// Initialize the form when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new ContactForm();
});

// Additional accessibility enhancements
document.addEventListener("DOMContentLoaded", () => {
  // Add skip link for keyboard users
  const skipLink = document.createElement("a");
  skipLink.href = "#contactForm";
  skipLink.textContent = "Skip to main content";
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: hsl(169, 82%, 27%);
    color: white;
    padding: 8px;
    text-decoration: none;
    border-radius: 4px;
    z-index: 1000;
    transition: top 0.3s;
  `;

  skipLink.addEventListener("focus", () => {
    skipLink.style.top = "6px";
  });

  skipLink.addEventListener("blur", () => {
    skipLink.style.top = "-40px";
  });

  document.body.insertBefore(skipLink, document.body.firstChild);

  // Add form reset functionality
  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.textContent = "Reset Form";
  resetBtn.className = "reset-btn";
  resetBtn.style.cssText = `
    background: hsl(186, 15%, 59%);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 12px 24px;
    font-family: "Karla", sans-serif;
    font-size: 16px;
    cursor: pointer;
    margin-top: 16px;
    transition: background-color 0.3s ease;
  `;

  resetBtn.addEventListener("click", () => {
    document.getElementById("contactForm").reset();
    document.querySelectorAll(".error-message").forEach((error) => {
      error.classList.remove("show");
    });
    document.querySelectorAll(".error").forEach((input) => {
      input.classList.remove("error");
    });
    document.getElementById("successMessage").classList.remove("show");
    document.getElementById("successMessage").setAttribute("hidden", "");
    document.getElementById("successOverlay").classList.remove("show");
    document.getElementById("successOverlay").setAttribute("hidden", "");
  });

  resetBtn.addEventListener("mouseenter", () => {
    resetBtn.style.backgroundColor = "hsl(187, 24%, 22%)";
  });

  resetBtn.addEventListener("mouseleave", () => {
    resetBtn.style.backgroundColor = "hsl(186, 15%, 59%)";
  });

  document.querySelector(".form-container").appendChild(resetBtn);
});
