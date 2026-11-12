// Get the menu button and navigation links from the HTML
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

// Show or hide the navigation menu when the button is clicked
menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// Close the mobile menu after a navigation link is selected
const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});

// Display the current year automatically in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Handle the contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    // Stop the browser from refreshing the page
    event.preventDefault();

    // Get the visitor's name
    const visitorName = document.getElementById("name").value;

    // Show a simple confirmation message
    formMessage.textContent = "Thank you, " + visitorName + "! Your message has been received.";

    // Clear the form fields
    contactForm.reset();
});
