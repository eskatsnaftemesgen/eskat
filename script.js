// 1. Dark mode feature
function changeTheme() {
    document.body.classList.toggle("dark-mode");
}

// 2. Contact form feature
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for your message! This is a demo form. Your message has not been sent.");

    this.reset();

});