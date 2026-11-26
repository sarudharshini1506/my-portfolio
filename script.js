// =============================
// 1. TYPING ANIMATION
// =============================

const words = [
    "Java Developer",
    "UI/UX Designer",
    "Computer Science Student",
    "Web Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingEffect() {

    const typingElement = document.getElementById("typing");

    const currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentWord.length) {

        isDeleting = true;
        speed = 1000;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;

    }

    setTimeout(typingEffect, speed);
}

typingEffect();


// =============================
// 2. DARK / LIGHT MODE
// =============================

const themeButton = document.getElementById("theme-toggle");

// Load saved theme when the website opens

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();


function updateThemeButton() {
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
}


// Switch themes when button is clicked

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    // Save selected theme

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("portfolio-theme", "dark");

    } else {

        localStorage.setItem("portfolio-theme", "light");

    }

    updateThemeButton();

});


// =============================
// 3. BACK TO TOP BUTTON
// =============================

const topButton = document.getElementById("top-button");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

function goToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}
// =============================
// 4. AUTOMATIC FOOTER YEAR
// =============================

document.getElementById("year").textContent =
    new Date().getFullYear();