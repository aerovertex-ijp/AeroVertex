/* ================= SMOOTH SCROLL ================= */

document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ================= SIMPLE NAVBAR EFFECT ================= */

window.addEventListener('scroll', function () {
    const header = document.querySelector('header');

    if (window.scrollY > 50) {
        header.style.background = "#030611";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.5)";
    } else {
        header.style.background = "#050814";
        header.style.boxShadow = "none";
    }
});

/* ================= CONTACT FORM HANDLING ================= */

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const message = form.querySelector("textarea").value;

    if (name && email && message) {
        alert("Thank you " + name + "! Your message has been sent successfully.");

        form.reset();
    } else {
        alert("Please fill all fields before submitting.");
    }
});

/* ================= SIMPLE FADE-IN ANIMATION ================= */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll("section").forEach(section => {
    section.style.opacity = 0;
    section.style.transform = "translateY(30px)";
    section.style.transition = "all 0.6s ease-in-out";

    observer.observe(section);
});
