// =====================================
// 01. LOADING SCREEN
// =====================================

window.addEventListener("load", function () {

const loader = document.getElementById("loader");

setTimeout(function () {
    loader.classList.add("hide");
}, 500);

});

// Safety fallback if a resource takes too long
setTimeout(function () {

const loader = document.getElementById("loader");

if (loader) {
    loader.classList.add("hide");
}

}, 5000);

// =====================================
// 02. COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
new Date().getFullYear();

// =====================================
// 03. AUTOMATIC AGE CALCULATOR
// =====================================

function calculateAge() {

const birthDate = new Date(2011, 8, 30);
const today = new Date();

let age = today.getFullYear() -
          birthDate.getFullYear();

const birthdayPending =
    today.getMonth() < birthDate.getMonth() ||
    (
        today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate()
    );

if (birthdayPending) {
    age--;
}

document.getElementById("age").textContent =
    age + " Years";

}

calculateAge();

// =====================================
// 04. TYPING ANIMATION
// =====================================

const typingElement =
document.getElementById("typing");

const words = [
"Student",
"Creative Thinker",
"Technology Lover",
"Football Fan",
"Digital Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

const currentWord = words[wordIndex];

if (!deleting) {

    typingElement.textContent =
        currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {

        deleting = true;

        setTimeout(typeEffect, 1200);
        return;

    }

} else {

    typingElement.textContent =
        currentWord.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {

        deleting = false;

        wordIndex =
            (wordIndex + 1) % words.length;

    }

}

setTimeout(
    typeEffect,
    deleting ? 45 : 100
);

}

typeEffect();

// =====================================
// 05. MOBILE NAVIGATION
// =====================================

const menuToggle =
document.getElementById("menuToggle");

const navigation =
document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

const opened =
    navigation.classList.toggle("active");

menuToggle.setAttribute(
    "aria-expanded",
    String(opened)
);

menuToggle.textContent =
    opened ? "✕" : "☰";

});

// =====================================
// 06. CLOSE MOBILE MENU
// =====================================

const navigationLinks =
document.querySelectorAll(".navigation a");

navigationLinks.forEach(function (link) {

link.addEventListener("click", function () {

    navigation.classList.remove("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.textContent = "☰";

});

});

// =====================================
// 07. PROFILE IMAGE FALLBACK
// =====================================

const profileImage =
document.getElementById("profileImage");

const profileFallback =
document.getElementById("profileFallback");

function showProfileFallback() {

profileImage.style.display = "none";
profileFallback.style.display = "flex";

}

profileImage.addEventListener(
"error",
showProfileFallback
);

if (
profileImage.complete &&
profileImage.naturalWidth === 0
) {
showProfileFallback();
}

// =====================================
// 08. BACKGROUND VIDEO
// =====================================

const backgroundVideo =
document.querySelector(".video-background video");

backgroundVideo.addEventListener("error", function () {

console.warn(
    "Background video unavailable. Dark background remains active."
);

});

// Try autoplay when supported
const playPromise = backgroundVideo.play();

if (playPromise !== undefined) {

playPromise.catch(function () {

    console.log(
        "Video autoplay is unavailable on this device."
    );

});

}
