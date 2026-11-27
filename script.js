
// ==========================
// NAVBAR & MOBILE MENU
// ==========================
const navbar = document.querySelector("nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 80);
    }
});

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });
}

// ==========================
// HERO TYPING EFFECT
// ==========================
const words = [
    "Cyber Security Undergraduate",
    "Aspiring Security Professional",
    "Technology Enthusiast",
    "Programmer & Lifelong Learner"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1400);
            return;
        }
    } else {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 45 : 85);
}

typeEffect();

// ==========================
// SCROLL REVEAL
// ==========================
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".hidden").forEach(element => {
        revealObserver.observe(element);
    });

} else {
    document.querySelectorAll(".hidden").forEach(element => {
        element.classList.add("show");
    });
}

// ==========================
// BACK TO TOP
// ==========================
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("show", window.scrollY > 400);
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ==========================
// ACTIVE NAVIGATION
// ==========================
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 160) {
            current = section.id;
        }
    });

    navItems.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });
});

// ==========================
// EMAILJS CONTACT FORM
// ==========================
const contactForm = document.getElementById("contact-form");

if (contactForm && window.emailjs) {

    emailjs.init({
        publicKey: "iTi5ntRH2mIeTEMYg"
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        emailjs.sendForm(
            "service_2ppuyu9",
            "template_m4v0shm",
            this
        )
        .then(() => {
            alert("Message sent successfully!");
            contactForm.reset();
        })
        .catch(error => {
            console.error("EmailJS Error:", error);
            alert("Failed to send message. Please try again later.");
        });
    });
}
