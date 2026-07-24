// Sticky Navbar

const navbar = document.querySelector("nav");

window.addEventListener("scroll", function () {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    }

    else {

        navbar.classList.remove("scrolled");

    }

});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active");

});

const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

    });

});

const words = [
    "Cyber Security Student",
    "WordPress Developer",
    "SEO Specialist",
    "Python Programmer"
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingText = document.getElementById("typing-text");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingText.textContent = currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingText.textContent = currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}
typeEffect();

// ==========================
// SCROLL REVEAL
// ==========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        } else {

            entry.target.classList.remove("show");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".hidden").forEach((element) => {

    observer.observe(element);

});

// ==========================
// COUNTER ANIMATION
// ==========================

const stats = document.querySelector("#stats");
const counters = document.querySelectorAll(".counter");

let started = false;

const counterObserver = new IntersectionObserver((entries) => {

    if (entries[0].isIntersecting && !started) {

        started = true;

        counters.forEach(counter => {

            const target = Number(counter.dataset.target);

            let count = 0;

            const timer = setInterval(() => {

                count++;

                counter.textContent = count;

                if (count >= target) {

                    clearInterval(timer);

                }

            }, 120);

        });

    }

}, {
    threshold: 0.5
});

counterObserver.observe(stats);

// ==========================
// BACK TO TOP
// ==========================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==========================
// ACTIVE NAVIGATION
// ==========================

const sections = document.querySelectorAll("section");
const navItemsActive = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItemsActive.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==========================
// EMAILJS CONTACT FORM
// ==========================

// Initialize EmailJS
emailjs.init({
    publicKey: "iTi5ntRH2mIeTEMYg"
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(
        "service_2ppuyu9",
        "template_m4v0shm",
        this
    )
        .then(() => {

            alert("✅ Message sent successfully!");

            contactForm.reset();

        })
        .catch((error) => {

            console.error("EmailJS Error:", error);

            alert("❌ Failed to send message.");

        });

});