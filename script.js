// Run JS only after page fully loads
document.addEventListener("DOMContentLoaded", function () {
  // Smooth scroll to Contact section
  function scrollToContact() {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  }

  // Make function accessible from HTML button
  window.scrollToContact = scrollToContact;

  // Fade animation on scroll

  const elements = document.querySelectorAll(".fade");

  function revealSections() {
    elements.forEach(function (element) {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < window.innerHeight - 100) {
        element.classList.add("show");
      }
    });
  }

  // Trigger animation while scrolling
  window.addEventListener("scroll", revealSections);

  // Trigger animation once page loads
  revealSections();
});
