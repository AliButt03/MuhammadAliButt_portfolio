/* ---------------------------------------
 Helpers
--------------------------------------- */
function $(selector) {
  return document.querySelector(selector);
}
function $all(selector) {
  return document.querySelectorAll(selector);
}



/* =======================================
 1. NAVIGATION HIGHLIGHT
======================================= */
const links = $all("#main-nav a");
const currentPage = location.pathname.split("/").pop() || "index.html";

links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});



/*=======================================
 2. CLOCK + TIME ON PAGE
======================================= */
const clock = $("#clock");
const timeSpent = $("#timeOnPage");
const startTime = Date.now();

function updateClock() {
  if (!clock) return;

  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");

  clock.textContent = `🕒 ${h}:${m}:${s}`;
}

function updateTimer() {
  if (!timeSpent) return;

  const seconds = Math.floor((Date.now() - startTime) / 1000);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  timeSpent.textContent = `⏱ ${mins}:${String(secs).padStart(2, "0")}`;
}

setInterval(updateClock, 1000);
setInterval(updateTimer, 1000);

updateClock();
updateTimer();



/*=======================================
 3. THEME SWITCHER (HOME PAGE)
======================================= */
const themeBtn = $("#themeToggle");

if (themeBtn) {
  const savedTheme = localStorage.getItem("homeTheme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");

    const mode = document.body.classList.contains("light-theme")
      ? "light"
      : "dark";

    localStorage.setItem("homeTheme", mode);
  });
}



/* =======================================
 4. CONTACT FORM VALIDATION
======================================= */
const form = $("#contactForm");

if (form) {
  const nameField = $("#name");
  const emailField = $("#email");
  const subjectField = $("#subject");
  const messageField = $("#message");

  const nameErr = $("#nameError");
  const emailErr = $("#emailError");
  const subjectErr = $("#subjectError");
  const messageErr = $("#messageError");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    if (nameField.value.trim().length < 2) {
      nameErr.textContent = "Name must be at least 2 characters.";
      valid = false;
    } else {
      nameErr.textContent = "";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailField.value.trim())) {
      emailErr.textContent = "Enter a valid email.";
      valid = false;
    } else {
      emailErr.textContent = "";
    }

    if (subjectField.value.trim() !== "" && subjectField.value.trim().length < 2) {
      subjectErr.textContent = "Subject must be at least 2 characters.";
      valid = false;
    } else {
      subjectErr.textContent = "";
    }

    if (messageField.value.trim().length < 10) {
      messageErr.textContent = "Message must be at least 10 characters.";
      valid = false;
    } else {
      messageErr.textContent = "";
    }

    if (valid) {
      alert("Form submitted successfully (demo).");
      form.reset();
    }
  });
}
