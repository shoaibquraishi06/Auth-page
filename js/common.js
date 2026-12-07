// Shared helpers for both forms. No credentials are stored or transmitted.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldError(input, errorElement, message) {
  const wrap = input.closest(".input-wrap");
  errorElement.textContent = message;
  if (wrap) {
    wrap.classList.toggle("invalid", Boolean(message));
  }
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function clearFieldError(input, errorElement) {
  setFieldError(input, errorElement, "");
}

function showFormMessage(element, message, type = "success") {
  element.textContent = message;
  element.className = `form-message show ${type}`;
}

function setupPasswordToggles() {
  document.querySelectorAll("[data-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = button.parentElement.querySelector("input");
      const shouldShow = input.type === "password";
      input.type = shouldShow ? "text" : "password";
      button.textContent = shouldShow ? "Hide" : "Show";
      button.setAttribute("aria-label", shouldShow ? "Hide password" : "Show password");
    });
  });
}

document.addEventListener("DOMContentLoaded", setupPasswordToggles);
