document.addEventListener("DOMContentLoaded", function () {
    const bannerSection = document.getElementById("banner-section");
    const footerSection = document.querySelector("footer");
    const navbar = document.querySelector("nav");
    const learnSection = document.getElementById("learn-section");
    const faqSection = document.getElementById("faq-section");
    const loginBtn = document.getElementById("login-btn");
    const logoutBtn = document.getElementById("logout-btn");

    navbar.style.display = "none";
    learnSection.style.display = "none";
    faqSection.style.display = "none";

    loginBtn.addEventListener("click", function () {
        const name = document.querySelector('input[type="text"]').value.trim();
        const password = document.querySelector('input[type="password"]').value;

        if (!name) {
            alert("Please enter your name!");
            return;
        }
        if (password !== "123456") {
            alert("Incorrect password! Try again.");
            return;
        }

        alert("Login successful!");
        bannerSection.style.display = "none";
        navbar.style.display = "block";
        learnSection.style.display = "block";
        faqSection.style.display = "block";
    });

    // Logout Button Click Event
    logoutBtn.addEventListener("click", function () {
        navbar.style.display = "none";
        learnSection.style.display = "none";
        faqSection.style.display = "none";
        bannerSection.style.display = "flex";
    });
});
