/* ==========================================================================
   Go with Sam — Central Site Configuration & Small UI Helpers
   Update your Calendly link and contact details once here, and every page
   will automatically pick them up.
   ========================================================================== */

const SITE_CONFIG = {
  // Replace with Sam's real Calendly link (e.g., "https://calendly.com/gowithsam/consultation")
  calendlyUrl: "https://calendly.com/YOUR-CALENDLY-USERNAME",

  // Replace with Sam's real contact info
  email: "samantha@gowithsamtravel.com",
  phone: "(406) 885-7136",
  phoneHref: "tel:+14068857136",
  location: "[City, State]",

  // Replace with Sam's real social profile URLs (leave blank "" if not used)
  socials: {
    instagram: "",
    facebook: ""
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when clicking a link on mobile
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Sync all Calendly consultation buttons from SITE_CONFIG
  if (SITE_CONFIG.calendlyUrl) {
    document.querySelectorAll("[data-calendly-link]").forEach((el) => {
      el.setAttribute("href", SITE_CONFIG.calendlyUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }

  // 3. Sync basic contact placeholders across footer / contact page
  document.querySelectorAll("[data-site-email]").forEach((el) => {
    if (el.tagName === "A") {
      el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
    }
    if (!el.hasAttribute("data-keep-label")) {
      el.textContent = SITE_CONFIG.email;
    }
  });

  document.querySelectorAll("[data-site-phone]").forEach((el) => {
    if (el.tagName === "A") {
      el.setAttribute("href", SITE_CONFIG.phoneHref);
    }
    el.textContent = SITE_CONFIG.phone;
  });

  document.querySelectorAll("[data-site-location]").forEach((el) => {
    el.textContent = SITE_CONFIG.location;
  });

  // Sync social links when URLs are filled in SITE_CONFIG.socials
  document.querySelectorAll("[data-social]").forEach((el) => {
    const key = el.getAttribute("data-social");
    const url = SITE_CONFIG.socials[key];
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.classList.remove("is-placeholder");
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("is-placeholder");
    }
  });

  // 4. Gracefully show photo placeholder guides until real images are added
  document.querySelectorAll(".photo-slot img").forEach((img) => {
    const slot = img.closest(".photo-slot");
    if (!slot) return;

    const markEmpty = () => {
      img.style.display = "none";
      slot.classList.add("is-empty");
    };

    const markLoaded = () => {
      img.style.display = "block";
      slot.classList.remove("is-empty");
    };

    img.addEventListener("error", markEmpty);
    img.addEventListener("load", markLoaded);

    if (img.complete) {
      if (img.naturalWidth === 0) {
        markEmpty();
      } else {
        markLoaded();
      }
    }
  });

  // 5. Auto-update copyright year
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
});
