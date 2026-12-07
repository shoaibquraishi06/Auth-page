function initRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;

  const name = document.getElementById("fullName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const terms = document.getElementById("terms");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmError = document.getElementById("confirmError");
  const termsError = document.getElementById("termsError");
  const message = document.getElementById("formMessage");

  const fields = [
    [name, nameError], [email, emailError],
    [password, passwordError], [confirmPassword, confirmError]
  ];

  fields.forEach(([input, error]) => {
    input.addEventListener("input", () => {
      clearFieldError(input, error);
      message.className = "form-message";
      message.textContent = "";
    });
  });

  terms.addEventListener("change", () => {
    termsError.textContent = "";
    message.className = "form-message";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    if (name.value.trim().length < 2) {
      setFieldError(name, nameError, "Please enter your full name (at least 2 characters).");
      valid = false;
    } else {
      clearFieldError(name, nameError);
    }

    if (!email.value.trim()) {
      setFieldError(email, emailError, "Please enter your email address.");
      valid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      setFieldError(email, emailError, "Enter a valid email address.");
      valid = false;
    } else {
      clearFieldError(email, emailError);
    }

    const strongEnough = password.value.length >= 8 &&
      /[A-Za-z]/.test(password.value) &&
      /\d/.test(password.value);

    if (!password.value) {
      setFieldError(password, passwordError, "Please create a password.");
      valid = false;
    } else if (!strongEnough) {
      setFieldError(password, passwordError, "Use at least 8 characters with at least one letter and one number.");
      valid = false;
    } else {
      clearFieldError(password, passwordError);
    }

    if (!confirmPassword.value) {
      setFieldError(confirmPassword, confirmError, "Please confirm your password.");
      valid = false;
    } else if (confirmPassword.value !== password.value) {
      setFieldError(confirmPassword, confirmError, "Passwords do not match.");
      valid = false;
    } else {
      clearFieldError(confirmPassword, confirmError);
    }

    if (!terms.checked) {
      termsError.textContent = "Please agree to the Terms and Conditions to continue.";
      valid = false;
    } else {
      termsError.textContent = "";
    }

    if (valid) {
      showFormMessage(
        message,
        "All fields passed frontend validation. No account has been created and no information has been sent or saved.",
        "success"
      );
      form.reset();
      document.querySelectorAll(".input-wrap").forEach((wrap) => wrap.classList.remove("invalid"));
    }
  });

  document.getElementById("termsLink").addEventListener("click", (event) => {
    event.preventDefault();
    showFormMessage(message, "Please review the terms provided by the portal owner. This demo does not include a legal terms document.", "info");
  });
}
initRegisterForm();