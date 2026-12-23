// Get the Menu button and the list of links
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// Open or close the menu when the button is clicked (phones only)
btn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", isOpen);
});

// Close the menu after tapping a link
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  });
});