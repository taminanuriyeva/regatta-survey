// 1) Create a Google Apps Script Web App using the code in apps-script.gs
// 2) Deploy it and paste the Web App URL below:
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyxk_YZXknStvGJwBfki2xzd_9RthVPgwZuDKxWvgs9yaG9Hpdpjbztz8O6Zc4GUO1Epw/exec";

const form = document.getElementById("regattaForm");
const statusEl = document.getElementById("status");
const submitBtn = document.getElementById("submitBtn");
const timestamp = document.getElementById("timestamp");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")) {
    showStatus("Add your Google Apps Script URL in script.js first.", "error");
    return;
  }

  timestamp.value = new Date().toISOString();
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending to the harbor...";
  showStatus("", "");

  const data = Object.fromEntries(new FormData(form).entries());

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    form.reset();
    showStatus("Aye aye! Your answer has reached the harbor ⚓", "success");
  } catch (error) {
    showStatus("The message got lost at sea. Please try again.", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send my signal flare 🚩";
  }
});

function showStatus(message, type) {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
}
