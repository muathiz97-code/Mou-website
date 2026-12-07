alert("Happy to see you again Muath")
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  formMessage.textContent = "Thanks for getting in touch!";
  contactForm.reset();
});