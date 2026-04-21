const sections = document.querySelectorAll(".hero, .section, .footer");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.18 }
);

sections.forEach((section, index) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(24px)";
  section.style.transition = `opacity 600ms ease ${index * 80}ms, transform 600ms ease ${index * 80}ms`;
  observer.observe(section);
});
