function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const message = document.getElementById("formMessage");

  [email, password].forEach((input) => {
    input.addEventListener("input", () => {
      const error = input === email ? emailError : passwordError;
      clearFieldError(input, error);
      message.className = "form-message";
      message.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    if (!email.value.trim()) {
      setFieldError(email, emailError, "Please enter your email address.");
      valid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      setFieldError(email, emailError, "Enter a valid email address.");
      valid = false;
    } else {
      clearFieldError(email, emailError);
    }

    if (!password.value) {
      setFieldError(password, passwordError, "Please enter your password.");
      valid = false;
    } else if (password.value.length < 8) {
      setFieldError(password, passwordError, "Password must be at least 8 characters.");
      valid = false;
    } else {
      clearFieldError(password, passwordError);
    }

    if (valid) {
      showFormMessage(
        message,
        "Form validation successful. This is a frontend preview only; no sign-in or authentication has taken place.",
        "success"
      );
    }
  });

  document.getElementById("forgotLink").addEventListener("click", (event) => {
    event.preventDefault();
    showFormMessage(message, "Password recovery is not connected in this frontend preview. Please contact the portal administrator.", "info");
  });
}
initLoginForm();