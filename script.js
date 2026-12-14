// =============================
// PAGE LOADER
// =============================

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {
    loader.classList.add("hide");
}, 700);

});

// =============================
// DYNAMIC YEAR
// =============================

document.getElementById("year").textContent =
new Date().getFullYear();

// =============================
// AGE CALCULATOR
// =============================

function calculateAge() {

const birthDate = new Date(2011, 8, 30);
const today = new Date();

let age =
    today.getFullYear() - birthDate.getFullYear();

const birthdayNotReached =
    today.getMonth() < birthDate.getMonth() ||
    (
        today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate()
    );

if (birthdayNotReached) {
    age--;
}

document.getElementById("age").textContent =
    age + " Years Old";

}

calculateAge();

// =============================
// TYPING ANIMATION
// =============================

const typingElement = document.getElementById("typing");

const words = [
"Creative Thinker",
"Technology Lover",
"Football Fan",
"Gaming Enthusiast"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {

const currentWord = words[wordIndex];

if (!deleting) {

    typingElement.textContent =
        currentWord.substring(0, characterIndex + 1);

    characterIndex++;

    if (characterIndex === currentWord.length) {

        deleting = true;

        setTimeout(typingAnimation, 1200);

        return;
    }

} else {

    typingElement.textContent =
        currentWord.substring(0, characterIndex - 1);

    characterIndex--;

    if (characterIndex === 0) {

        deleting = false;

        wordIndex =
            (wordIndex + 1) % words.length;

    }

}

setTimeout(
    typingAnimation,
    deleting ? 45 : 100
);

}

typingAnimation();

// =============================
// MOBILE NAVIGATION
// =============================

const menuToggle =
document.getElementById("menuToggle");

const navigation =
document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

const isOpen = navigation.classList.toggle("active");

menuToggle.setAttribute("aria-expanded", isOpen);

menuToggle.textContent = isOpen ? "✕" : "☰";

});

document.querySelectorAll(".navigation a").forEach(link => {

link.addEventListener("click", () => {

    navigation.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";

});

});
