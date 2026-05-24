// Header element changes style after the page scrolls.
const header = document.querySelector(".site-header");

// Hamburger button used to open and close the mobile navigation.
const toggle = document.querySelector(".menu-toggle");

// Navigation link wrapper; becomes a fullscreen overlay on mobile.
const navLinks = document.querySelector(".nav-links");

// All elements that should animate when they enter the viewport.
const animatedItems = document.querySelectorAll(".reveal, .pop-in");

// Adds the compact, blurred header style once the user scrolls past the hero top.
const setHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

// Closes the mobile menu and resets accessibility labels.
const closeMenu = () => {
  document.body.classList.remove("menu-open");
  navLinks.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation menu");
};

// Toggle the mobile menu when the hamburger button is clicked.
toggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after selecting any navigation link.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Keep the header state in sync with scroll position.
window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

// Watches animated elements and reveals them when enough of the element is visible.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px",
  }
);

// Stagger animation delays slightly so cards feel more natural as they appear.
animatedItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
  observer.observe(item);
});
