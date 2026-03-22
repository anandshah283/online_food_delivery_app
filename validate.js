const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorEl = document.getElementById("error");
const successEl = document.getElementById("success");

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
  successEl.classList.add("hidden");
}

function showSuccess(message) {
  successEl.textContent = message;
  successEl.classList.remove("hidden");
  errorEl.classList.add("hidden");
}

function hideMessages() {
  errorEl.classList.add("hidden");
  successEl.classList.add("hidden");
}

emailInput.addEventListener("input", hideMessages);
passwordInput.addEventListener("input", hideMessages);

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  hideMessages();

  if (!email || !password) {
    showError("Please enter email and password.");
    return;
  }

  if (email === "admin@gmail.com" && password === "admin@123") {
    localStorage.setItem("login", "true");
    showSuccess("Login successful. Redirecting...");
    setTimeout(() => {
      window.location.replace("index.html");
    }, 1000);
  } else {
    showError("Invalid email or password.");
  }
});

loginForm.addEventListener("reset", function () {
  setTimeout(() => {
    hideMessages();
  }, 0);
});