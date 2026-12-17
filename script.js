// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// =====================================
// LIGHT AND DARK MODE
// =====================================

const themeToggle = document.getElementById("theme-toggle");


// Load previously selected theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️";

    themeToggle.setAttribute("aria-label", "Switch to light mode");

}


// Theme switching function

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {

        themeToggle.textContent = "☀️";

        themeToggle.setAttribute("aria-label", "Switch to light mode");

        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "🌙";

        themeToggle.setAttribute("aria-label", "Switch to dark mode");

        localStorage.setItem("theme", "light");

    }

});


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();