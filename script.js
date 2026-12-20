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


  const revealAccountButton = document.querySelector(".reveal-account-btn");
  const bankDetailsPanel = document.querySelector("#bank-details-panel");

  if (revealAccountButton && bankDetailsPanel) {
    revealAccountButton.addEventListener("click", () => {
      const isCurrentlyHidden = bankDetailsPanel.hidden;
      bankDetailsPanel.hidden = !isCurrentlyHidden;
      revealAccountButton.setAttribute("aria-expanded", String(isCurrentlyHidden));
      revealAccountButton.innerHTML = isCurrentlyHidden
        ? 'Hide Bank Details <span aria-hidden="true">↑</span>'
        : 'View Bank Details <span aria-hidden="true">→</span>';
    });
  }

  const copyAccountButton = document.querySelector(".copy-account-btn");
  const copyAccountStatus = document.querySelector(".copy-account-status");

  if (copyAccountButton) {
    copyAccountButton.addEventListener("click", async () => {
      const accountNumber = copyAccountButton.dataset.copyAccount;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(accountNumber);
        } else {
          const temporaryInput = document.createElement("textarea");
          temporaryInput.value = accountNumber;
          temporaryInput.setAttribute("readonly", "");
          temporaryInput.style.position = "absolute";
          temporaryInput.style.left = "-9999px";
          document.body.appendChild(temporaryInput);
          temporaryInput.select();
          const copied = document.execCommand("copy");
          temporaryInput.remove();
          if (!copied) throw new Error("Copy command failed");
        }
        copyAccountButton.textContent = "✓ Copied";
        if (copyAccountStatus) copyAccountStatus.textContent = "Account number copied successfully.";
        window.setTimeout(() => {
          copyAccountButton.innerHTML = '<span aria-hidden="true">▢</span> Copy Account Number';
        }, 2200);
      } catch (error) {
        if (copyAccountStatus) copyAccountStatus.textContent = "Unable to copy automatically. Please select and copy the account number above.";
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

// Accessible scroll-reveal motion for page sections and content cards.
document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const revealSelectors = [
    ".intro-grid", ".purpose-card", ".section-heading", ".program-card",
    ".objective-card", ".commitment-intro", ".sdg-card", ".dira-panel",
    ".leader-card", ".support-copy", ".support-account", ".gallery-item",
    ".video-inner > div", ".video-list video", ".video-caption",
    ".legal-document-card", ".contact-grid > div"
  ];

  const revealItems = document.querySelectorAll(revealSelectors.join(","));
  if (!revealItems.length) return;

  revealItems.forEach((item, index) => {
    item.classList.add("reveal-on-scroll");
    const siblings = item.parentElement ? Array.from(item.parentElement.children).filter(
      child => child.matches(revealSelectors.join(","))
    ) : [];
    const siblingIndex = siblings.indexOf(item);
    item.style.setProperty("--reveal-delay", siblingIndex > 0 ? Math.min(siblingIndex * 90, 360) + "ms" : "0ms");
  });

  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach(item => observer.observe(item));
});
