/* =========================================
   NAILS BY HAWRAA
   MAIN JAVASCRIPT
========================================= */

/* =========================================
   01. GLOBAL ELEMENTS & SETTINGS
========================================= */

const toggle = document.getElementById("langToggle");
const menu = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
const overlay = document.getElementById("menuOverlay");
const backToTop = document.getElementById("backToTop");

let lang = "en";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

/* =========================================
   02. LANGUAGE SWITCHER
========================================= */

// Update all translatable elements and page direction.

function setLanguage(next) {
  lang = next;

  // Update document language and direction.
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.body.dir = document.documentElement.dir;

  // Update translated content.
  document.querySelectorAll("[data-en]").forEach((element) => {
    const value = element.getAttribute(`data-${next}`);

    if (value !== null) {
      element.innerHTML = value;
    }
  });

  // Update language switcher.
  if (toggle) {
    toggle.textContent = next === "en" ? "العربية" : "English";

    toggle.setAttribute(
      "aria-label",
      next === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية",
    );
  }

  // Update navigation accessibility label.
  if (nav) {
    nav.setAttribute(
      "aria-label",
      next === "en" ? "Main navigation" : "القائمة الرئيسية",
    );
  }

  // Update mobile menu accessibility label.
  if (menu) {
    const isOpen = menu.getAttribute("aria-expanded") === "true";

    menu.setAttribute(
      "aria-label",
      next === "en"
        ? isOpen
          ? "Close menu"
          : "Open menu"
        : isOpen
          ? "إغلاق القائمة"
          : "فتح القائمة",
    );
  }
}

// Listen for language switcher clicks.
if (toggle) {
  toggle.addEventListener("click", () => {
    setLanguage(lang === "en" ? "ar" : "en");
  });

  toggle.setAttribute("aria-label", "Switch to Arabic");
}

/* =========================================
   03. MOBILE NAVIGATION
========================================= */

// Set initial accessibility attributes.

if (menu) {
  menu.setAttribute("aria-label", "Open menu");
  menu.setAttribute("aria-expanded", "false");
}

if (nav) {
  nav.setAttribute("aria-label", "Main navigation");
}

// Open mobile navigation.

function openMenu() {
  if (!menu || !nav) return;

  nav.classList.add("open");
  menu.classList.add("open");

  if (overlay) {
    overlay.classList.add("show");
  }

  document.body.classList.add("menu-open");

  menu.setAttribute("aria-expanded", "true");
  menu.setAttribute(
    "aria-label",
    lang === "en" ? "Close menu" : "إغلاق القائمة",
  );
}

// Close mobile navigation.

function closeMenu() {
  if (!menu || !nav) return;

  nav.classList.remove("open");
  menu.classList.remove("open");

  if (overlay) {
    overlay.classList.remove("show");
  }

  document.body.classList.remove("menu-open");

  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", lang === "en" ? "Open menu" : "فتح القائمة");
}

// Toggle menu when clicking the menu button.

if (menu && nav) {
  menu.addEventListener("click", () => {
    const isOpen = nav.classList.contains("open");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

// Close menu when clicking the overlay.

if (overlay) {
  overlay.addEventListener("click", closeMenu);
}

// Close menu when clicking outside navigation.

document.addEventListener("click", (event) => {
  if (!nav || !nav.classList.contains("open")) return;

  const clickedInsideMenu =
    nav.contains(event.target) || (menu && menu.contains(event.target));

  if (!clickedInsideMenu && (!overlay || !overlay.contains(event.target))) {
    closeMenu();
  }
});

// Close menu after selecting a navigation link.

if (nav) {
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

// Close menu with Escape key.

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// Close menu when returning to desktop screen size.

window.addEventListener("resize", () => {
  if (window.innerWidth > 650) {
    closeMenu();
  }
});

/* =========================================
   04. FOOTER YEAR
========================================= */

// Automatically update copyright year.

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================
   05. BACK TO TOP BUTTON
========================================= */

// Show or hide the button depending on scroll position.

if (backToTop) {
  window.addEventListener(
    "scroll",
    () => {
      backToTop.classList.toggle("show", window.scrollY > 350);
    },
    { passive: true },
  );

  // Smoothly return to the top of the page.

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  });
}

/* =========================================
   06. SCROLL REVEAL ANIMATIONS
========================================= */

// Elements appear smoothly when entering the viewport.

const revealGroups = [
  // Hero section.
  {
    selector: ".hero-copy > *, .hero-visual, .hero-bottom",
    delay: 100,
  },

  // Introduction section.
  {
    selector: ".intro .section-kicker, .intro-grid > *",
    delay: 120,
  },

  // Services section.
  {
    selector:
      ".services .section-kicker, .services-heading > *, .services-foot",
    delay: 120,
  },

  // Individual service cards.
  {
    selector: ".service-card",
    delay: 150,
  },

  // Gallery section.
  {
    selector: ".gallery-top > *, .gallery-bottom",
    delay: 120,
  },

  // Individual gallery images.
  {
    selector: ".gallery-item",
    delay: 140,
  },

  // Quote section.
  {
    selector: ".quote-band > *",
    delay: 100,
  },

  // Contact section.
  {
    selector: ".contact-left > *, .contact-card",
    delay: 120,
  },
];

// Initialize animations when IntersectionObserver is supported.

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Reveal element.
          entry.target.classList.add("is-visible");

          // Stop observing once revealed.
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  // Register all reveal elements.

  revealGroups.forEach((group) => {
    const elements = document.querySelectorAll(group.selector);

    elements.forEach((element, index) => {
      element.classList.add("reveal");

      // Stagger animations for a smoother appearance.
      element.style.transitionDelay = `${index * group.delay}ms`;

      revealObserver.observe(element);
    });
  });
} else {
  // Fallback for browsers without IntersectionObserver.

  revealGroups.forEach((group) => {
    document.querySelectorAll(group.selector).forEach((element) => {
      element.classList.add("is-visible");
    });
  });
}

/* =========================================
   END OF MAIN JAVASCRIPT
========================================= */
