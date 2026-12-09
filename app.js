const toggle = document.querySelector(".line-container");
const menu = document.querySelector(".menu");

function setOpen(open) {
  toggle.classList.toggle("active", open);
  menu.classList.toggle("active", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menu.inert = !open;
}

toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setOpen(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
});

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;
  const destination = document.getElementById(link.hash.slice(1));
  if (!destination) return;
  setOpen(false);
  destination.focus();
});
