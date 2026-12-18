
// TECH ACADEMY JAVASCRIPT

// Select the menu button
const menuButton = document.querySelector(".menu-toggle");

// Select the navigation links
const navLinks = document.querySelector(".nav-links");

// Listen for button clicks
menuButton.addEventListener("click", function() {

    // Toggle the menu visibility
    navLinks.classList.toggle("active");

    // Check whether the menu is open
    const isOpen = navLinks.classList.contains("active");

    // Update accessibility information
    menuButton.setAttribute("aria-expanded", isOpen);

});
const registrationForm = document.querySelector("#registrationForm");

if (registrationForm) {
    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.querySelector("#fullName").value.trim();
        const email = document.querySelector("#email").value.trim();
        const formMessage = document.querySelector("#formMessage");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (fullName === "") {
    formMessage.textContent = "Please enter your full name.";
    formMessage.style.color = "red";

} else if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "red";

} else {
    formMessage.textContent = "Registration successful!";
    formMessage.style.color = "green";

    registrationForm.reset();
}
    });
}