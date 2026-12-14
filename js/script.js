// =========================================
// script.js – small JavaScript for my website
// =========================================

// ---------- 1. Phone menu (hamburger button) ----------

// Find the button and the list of links on the page
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// When the button is clicked, open or close the menu
menuButton.addEventListener("click", function () {
  // toggle() adds the class "open" if it is not there,
  // and removes it if it is there. It returns true when the menu is open.
  const isOpen = navLinks.classList.toggle("open");

  // Change the icon: ☰ when closed, ✕ when open
  menuButton.textContent = isOpen ? "✕" : "☰";

  // Tell screen readers if the menu is open or closed
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// ---------- 2. Profile photo placeholder ----------

// The Home page and the About page both have a profile photo
const profileImages = document.querySelectorAll("img.profile-img");

// If a photo cannot load, show a plain grey circle instead
function showPlaceholder(img) {
  const circle = document.createElement("div");
  circle.className = img.className;   // same size and round shape
  circle.setAttribute("role", "img");
  circle.setAttribute("aria-label", img.alt); // keep the alt text
  img.replaceWith(circle);
}

profileImages.forEach(function (img) {
  // The image may have already failed before this script ran
  if (img.complete && img.naturalWidth === 0) {
    showPlaceholder(img);
  } else {
    img.addEventListener("error", function () {
      showPlaceholder(img);
    });
  }
});

// ---------- 3. Sections fade in when I scroll to them ----------

// Tell the CSS that JavaScript is working (CSS hides .reveal sections only then)
document.documentElement.classList.add("js");

const revealSections = document.querySelectorAll(".reveal");

// IntersectionObserver tells us when an element comes on screen
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible"); // CSS makes it fade in
      observer.unobserve(entry.target);      // only animate one time
    }
  });
}, {
  threshold: 0.15 // start when 15% of the section is on screen
});

revealSections.forEach(function (section) {
  observer.observe(section);
});
