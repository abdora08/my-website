// ================== Mobile Menu Toggle ==================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  // Toggle the same class used in CSS for mobile menu visibility
  navLinks.classList.toggle("show");
  menuBtn.classList.toggle("active");
});

// ================== Smooth Scroll ==================
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    // Close mobile menu after click
    if (navLinks.classList.contains("showMenu")) {
      navLinks.classList.remove("showMenu");
    }
  });
});

// ================== Scroll Spy ==================
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ================== Scroll Reveal ==================
const revealElements = document.querySelectorAll(
  ".home-content, .home-img, .about-container, .project-card, .contact-content"
);

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-active");
        observer.unobserve(entry.target); // reveal once
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => {
  el.classList.add("reveal"); // initial class
  revealObserver.observe(el);
});

// ================== Back to Top Button ==================
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});
