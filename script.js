// Remove the ChatGPT referral tag from the address bar without changing other URL parts.
(() => {
  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.get("utm_source") === "chatgpt.com") {
    currentUrl.searchParams.delete("utm_source");
    window.history.replaceState(null, "", currentUrl.pathname + currentUrl.search + currentUrl.hash);
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.textContent = "☰";
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.textContent = "☰";
      }
    });
  }

  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    if (header) {
      header.style.boxShadow = window.scrollY > 20
        ? "0 5px 24px rgba(8, 40, 25, .10)"
        : "none";
    }
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
});