console.log("Portfolio JavaScript is running");
const themeToggleButton = document.querySelector("#theme-toggle");
const menuToggleButton = document.querySelector("#menu-toggle");
const navigationLinks = document.querySelector("#nav-links");
const currentYear = document.querySelector("#current-year");
const rootElement = document.documentElement;

function applyTheme(theme) {
  rootElement.dataset.theme = theme;
  const isLightTheme = theme === "light";
  themeToggleButton.setAttribute(
    "aria-label",
    isLightTheme ? "Switch to dark mode" : "Switch to light mode",
  );
  themeToggleButton.setAttribute(
    "title",
    isLightTheme ? "Switch to dark mode" : "Switch to light mode",
  );
}

const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: light)")
  .matches
  ? "light"
  : "dark";

applyTheme(savedTheme || preferredTheme);

themeToggleButton.addEventListener("click", () => {
  const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

menuToggleButton.addEventListener("click", () => {
  const isExpanded = menuToggleButton.getAttribute("aria-expanded") === "true";
  menuToggleButton.setAttribute("aria-expanded", String(!isExpanded));
  menuToggleButton.setAttribute(
    "aria-label",
    isExpanded ? "Open navigation menu" : "Close navigation menu",
  );
  navigationLinks.classList.toggle("is-open", !isExpanded);
});

navigationLinks.querySelectorAll("a").forEach((navigationLink) => {
  navigationLink.addEventListener("click", () => {
    navigationLinks.classList.remove("is-open");
    menuToggleButton.setAttribute("aria-expanded", "false");
    menuToggleButton.setAttribute("aria-label", "Open navigation menu");
  });
});

currentYear.textContent = new Date().getFullYear();

applyTheme(savedTheme || preferredTheme);

console.log("Current theme:", rootElement.dataset.theme);
