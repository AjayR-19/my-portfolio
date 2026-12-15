$(function () {
  // Current year in the footer
  $(".year").text(new Date().getFullYear());

  // Mobile navigation
  $(".menu-toggle").on("click", function () {
    const isOpen = $(".nav").hasClass("open");
    $(".nav").toggleClass("open");
    $(this).attr("aria-expanded", String(!isOpen));
    $(this).text(isOpen ? "☰" : "×");
  });

  // Close mobile menu after selecting a page
  $(".nav a").on("click", function () {
    $(".nav").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false").text("☰");
  });

  // Subtle reveal animation for content sections
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".overview-card, .resume-section, .bio-panel").forEach((item) => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }
});
