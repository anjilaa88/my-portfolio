
// Display a welcome message in the browser console
console.log("Welcome to my portfolio!");

// Select all navigation links
const navLinks = document.querySelectorAll("nav a");

// Add smooth navigation
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigation clicked:", link.textContent);
    });
});

