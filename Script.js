// Smooth scrolling for navigation
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav ul li a");

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sectionId = link.getAttribute("href").substring(1);
      const section = document.getElementById(sectionId);
      section.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Contact form functionality
  const form = document.getElementById("contactForm");
  const response = document.getElementById("formResponse");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    response.textContent = `Thank you, ${name}! Your message has been sent.`;
    form.reset();
  });

  console.log("Portfolio website loaded successfully!");
});

  console.log("A Website About Me")
  response. textContent 