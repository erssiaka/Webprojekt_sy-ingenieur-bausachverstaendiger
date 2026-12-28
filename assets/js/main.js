document.addEventListener("DOMContentLoaded", () => {
 const toggle = document.getElementById("menuToggle");
 const nav = document.getElementById("navLinks");
 if (toggle && nav) {
 toggle.addEventListener("click", () => {
 const open = nav.classList.toggle("open");
 toggle.setAttribute("aria-expanded", String(open));
 });
 }

 const form = document.getElementById("terminForm");
 const statusEl = document.getElementById("terminStatus");
 if (form && statusEl) {
 form.addEventListener("submit", (e) => {
 e.preventDefault();
 const honeypot = form.querySelector('input[name="website"]');
 if (honeypot && honeypot.value.trim() !== "") return;
 statusEl.textContent = "Ihre unverbindliche Terminanfrage wurde erfasst. Wir melden uns persönlich zur Abstimmung.";
 statusEl.style.color = "#111827";
 statusEl.style.fontWeight = "600";
 form.reset();
 });
 }
});

