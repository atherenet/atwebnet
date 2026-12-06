document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menu");
  const navLinks = document.getElementById("navlinks");
  const yearElement = document.getElementById("year");

  // Mobile navigation toggle
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu after selecting a section
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Keep the footer year current
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
});
