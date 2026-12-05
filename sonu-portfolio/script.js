// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after choosing a section
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();

// The contact form prepares an email in the visitor's email application.
// Replace this address with your own before publishing.
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");
const portfolioEmail = "your-email@example.com";

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (portfolioEmail === "your-email@example.com") {
    formNote.textContent = "Please replace your-email@example.com in script.js with your real email address first.";
    return;
  }

  const formData = new FormData(contactForm);
  const senderName = formData.get("name");
  const senderEmail = formData.get("email");
  const message = formData.get("message");

  const subject = encodeURIComponent(`Portfolio enquiry from ${senderName}`);
  const body = encodeURIComponent(
    `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
  );

  window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
  formNote.textContent = "Your email application should open with the message ready to send.";
});
