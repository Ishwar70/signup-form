const form = document.getElementById("signupForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  // Clear previous messages
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.getElementById("successMessage").textContent = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  // Name validation
  if (name.length < 3) {
    document.getElementById("nameError").textContent =
      "Name must be at least 3 characters.";
    valid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById("emailError").textContent =
      "Enter a valid email address.";
    valid = false;
  }

  // Password validation
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
  if (!passwordRegex.test(password)) {
    document.getElementById("passwordError").textContent =
      "Password must be 6+ chars, include 1 uppercase & 1 number.";
    valid = false;
  }

  // Confirm password
  if (password !== confirm) {
    document.getElementById("confirmError").textContent =
      "Passwords do not match.";
    valid = false;
  }

  // Terms check
  if (!terms) {
    alert("You must agree to the terms and conditions.");
    valid = false;
  }

  // Final success
  if (valid) {
    document.getElementById("successMessage").textContent =
      "Signup successful! Form submitted.";
    form.reset();
  }
});
