// ==================================
// 01. LOADING SCREEN
// ==================================

window.addEventListener("load", function () {

const loader = document.getElementById("loader");

setTimeout(function () {

    loader.classList.add("hide");

}, 500);

});

// ==================================
// 02. COPYRIGHT YEAR
// ==================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();

// ==================================
// 03. AUTOMATIC AGE CALCULATOR
// ==================================

function calculateAge() {

const birthYear = 2011;
const birthMonth = 8;
const birthDay = 30;

const today = new Date();

let age = today.getFullYear() - birthYear;

const birthdayNotReached =
    today.getMonth() < birthMonth ||
    (
        today.getMonth() === birthMonth &&
        today.getDate() < birthDay
    );

if (birthdayNotReached) {
    age--;
}

document.getElementById("age").textContent =
    age + " Years Old";

}

calculateAge();

// ==================================
// 04. TYPING ANIMATION
// ==================================

const typingElement = document.getElementById("typing");

const words = [
"Creative Thinker",
"Technology Lover",
"Football Fan",
"Gaming Enthusiast",
"Digital Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

const currentWord = words[wordIndex];

if (!isDeleting) {

    typingElement.textContent =
        currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {

        isDeleting = true;

        setTimeout(typeEffect, 1200);

        return;

    }

} else {

    typingElement.textContent =
        currentWord.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {

        isDeleting = false;

        wordIndex =
            (wordIndex + 1) % words.length;

    }

}

setTimeout(
    typeEffect,
    isDeleting ? 45 : 100
);

}

typeEffect();

// ==================================
// 05. MOBILE NAVIGATION
// ==================================

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

const isOpen = navigation.classList.toggle("active");

menuToggle.setAttribute(
    "aria-expanded",
    isOpen
);

menuToggle.textContent = isOpen ? "✕" : "☰";

});

// ==================================
// 06. CLOSE MENU AFTER CLICK
// ==================================

const navLinks = document.querySelectorAll(".navigation a");

navLinks.forEach(function (link) {

link.addEventListener("click", function () {

    navigation.classList.remove("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.textContent = "☰";

});

});

// ==================================
// 07. VIDEO FALLBACK
// ==================================

const backgroundVideo = document.querySelector(
".video-background video"
);

backgroundVideo.addEventListener("error", function () {

console.log("Background video could not be loaded.");

});
