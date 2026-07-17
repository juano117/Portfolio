// Highlights the matching nav dot as each section scrolls into view.
// IntersectionObserver watches elements and fires a callback whenever
// they enter or leave the viewport — no manual scroll-position math needed.

const sections = document.querySelectorAll(".panel");
const dots = document.querySelectorAll(".dot");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        dots.forEach((dot) => {
          dot.classList.toggle("active", dot.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.6 } // a section counts as "current" once 60% of it is visible
);

sections.forEach((section) => observer.observe(section));