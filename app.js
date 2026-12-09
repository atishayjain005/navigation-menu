const toggle = document.querySelector(".line-container");
const menu = document.querySelector(".menu");

document.documentElement.classList.add("js");
toggle.hidden = false;
menu.inert = true;
document.querySelectorAll("input").forEach((input) => { input.disabled = false; });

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
  if (!menu.contains(event.target) && !toggle.contains(event.target) && !event.target.matches(".topbar-search input")) setOpen(false);
});

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;
  const destination = document.getElementById(link.hash.slice(1));
  if (!destination) return;
  setOpen(false);
  destination.focus();
});

const searchInputs = [...document.querySelectorAll(".topbar-search input, .menu-search input")];
const links = [...menu.querySelectorAll(".menu-item")];
const filterStatus = menu.querySelector(".filter-status");
searchInputs.forEach((input) => {
  input.addEventListener("input", () => {
    searchInputs.forEach((other) => { other.value = input.value; });
    const query = input.value.trim().toLowerCase();
    let matches = 0;
    links.forEach((link) => {
      link.hidden = !link.textContent.toLowerCase().includes(query);
      if (!link.hidden) matches += 1;
    });
    filterStatus.textContent = matches === 0 ? "No matching destinations. Clear the search to see all links." : `${matches} destinations`;
    setOpen(true);
  });
});
