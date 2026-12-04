const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const profilePhoto = document.querySelector("#profile-photo");
const photoPlaceholder = document.querySelector("#photo-placeholder");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mainNav.classList.toggle("is-open", !isExpanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    }
  });
}

if (profilePhoto && photoPlaceholder) {
  profilePhoto.addEventListener("load", () => {
    profilePhoto.hidden = false;
    photoPlaceholder.hidden = true;
  });
  profilePhoto.addEventListener("error", () => {
    profilePhoto.hidden = true;
    photoPlaceholder.hidden = false;
  });
}