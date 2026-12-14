/* ===================================
   Nerdology - Main JavaScript
   Author: Lizbeth Sosa
   =================================== */

// ----- Myth vs. Fact cards -----

// Grab all the reveal buttons and the counter
const revealButtons = document.querySelectorAll(".reveal-btn");
const counter = document.getElementById("myth-counter");
const revealAllButton = document.getElementById("reveal-all");

// Updates the "Facts revealed: X of 6" text
function updateCounter() {
  if (counter) {
    const shown = document.querySelectorAll(".fact:not([hidden])").length;
    counter.textContent = "Facts revealed: " + shown + " of " + revealButtons.length;
  }
}

// Shows or hides the fact on one card
function toggleFact(button) {
  const fact = button.nextElementSibling;

  if (fact.hidden) {
    fact.hidden = false;
    button.textContent = "Hide the fact";
  } else {
    fact.hidden = true;
    button.textContent = "Reveal the fact";
  }

  updateCounter();
}

// When a reveal button is clicked, toggle its fact
revealButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    toggleFact(button);
  });
});

// "Reveal All" button shows every fact at once
if (revealAllButton) {
  revealAllButton.addEventListener("click", function () {
    revealButtons.forEach(function (button) {
      button.nextElementSibling.hidden = false;
      button.textContent = "Hide the fact";
    });
    updateCounter();
  });
}
// ----- Contact form -----

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    // Get the name the user typed
    const name = document.getElementById("name").value;

    // Show a thank-you message
    formMessage.textContent = "Thanks, " + name + "! Your nerd habit has been added to the research.";
    formMessage.hidden = false;

    // Clear the form
    contactForm.reset();
  });
}