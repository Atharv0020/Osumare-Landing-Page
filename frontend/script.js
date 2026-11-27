const API_BASE = window.OSUMARE_API_URL || "http://localhost:5000/api";
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#contactForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector(".form-status");
  const submit = form.querySelector('button[type="submit"]');
  const payload = Object.fromEntries(new FormData(form).entries());
  status.textContent = "Sending your message...";
  submit.disabled = true;
  try {
    const response = await fetch(`${API_BASE}/contact`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || "Unable to send your message.");
    status.textContent = result.message || "Thank you! Your message has been received.";
    form.reset();
  } catch (error) {
    status.textContent = `${error.message} Make sure the backend is running and MongoDB is configured.`;
  } finally { submit.disabled = false; }
});
