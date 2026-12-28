document.addEventListener("DOMContentLoaded", () => {
 const toggle = document.getElementById("menuToggle");
 const nav = document.getElementById("navLinks");
 if (toggle && nav) {
 toggle.addEventListener("click", () => {
 const open = nav.classList.toggle("open");
 toggle.setAttribute("aria-expanded", String(open));
 });
 }
});

