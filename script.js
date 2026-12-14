// ==========================
// ACTIVE NAVIGATION
// ==========================

const sections = document.querySelectorAll(".slide");
const navLinks = document.querySelectorAll(".navbar nav a");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.classList.add("active");
                }
            });

        }

    });

}, {
    threshold: 0.5
});

sections.forEach(section => {
    observer.observe(section);
});


// ==========================
// SMOOTH IMAGE REVEAL
// ==========================

const imageObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".profile-area").forEach(profile => {
    imageObserver.observe(profile);
});


// ==========================
// CURRENT YEAR
// ==========================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.innerHTML =
        `© ${new Date().getFullYear()} Your Name. All Rights Reserved.`;
}
