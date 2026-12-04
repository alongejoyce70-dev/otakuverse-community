
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


/* =========================
   IMAGE CAROUSEL
========================= */

const carouselTrack = document.getElementById("carouselTrack");
const slides = document.querySelectorAll(".carousel-slide");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("carouselDots");

let currentSlide = 0;
let slideInterval;

const totalSlides = slides.length;

// Create navigation dots
slides.forEach(function (_, index) {
    const dot = document.createElement("button");

    dot.classList.add("carousel-dot");
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

    dot.addEventListener("click", function () {
        showSlide(index);
        restartAutoSlide();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".carousel-dot");

// Display selected slide
function showSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;

    carouselTrack.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("active", dotIndex === currentSlide);
        dot.setAttribute("aria-current",
            dotIndex === currentSlide ? "true" : "false");
    });
}

// Next slide
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Previous slide
function previousSlide() {
    showSlide(currentSlide - 1);
}

// Button events
nextBtn.addEventListener("click", function () {
    nextSlide();
    restartAutoSlide();
});

prevBtn.addEventListener("click", function () {
    previousSlide();
    restartAutoSlide();
});

// Automatically change images
function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000);
}

// Restart timer after manual navigation
function restartAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// Pause automatic movement when the visitor hovers
const carousel = document.querySelector(".carousel");

carousel.addEventListener("mouseenter", function () {
    clearInterval(slideInterval);
});

carousel.addEventListener("mouseleave", function () {
    startAutoSlide();
});

// Start carousel
showSlide(0);
startAutoSlide();


/* =========================
   COMMUNITY MEMBERSHIP FORM
========================= */

const joinForm = document.getElementById("joinForm");
const formMessage = document.getElementById("formMessage");

joinForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const memberName =
        document.getElementById("memberName").value.trim();

    const memberEmail =
        document.getElementById("memberEmail").value.trim();

    if (!memberName || !memberEmail) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    const member = {
        name: memberName,
        email: memberEmail,
        dateJoined: new Date().toLocaleDateString()
    };

    // Retrieve existing members
    let members = JSON.parse(
        localStorage.getItem("otakuVerseMembers") || "[]"
    );

    // Prevent duplicate email registrations
    const alreadyJoined = members.some(function (existingMember) {
        return existingMember.email.toLowerCase() === memberEmail.toLowerCase();
    });

    if (alreadyJoined) {
        formMessage.textContent =
            "This email is already registered in this browser.";

        return;
    }

    // Save new member
    members.push(member);

    localStorage.setItem(
        "otakuVerseMembers",
        JSON.stringify(members)
    );

    formMessage.textContent =
        `Welcome to OtakuVerse, ${memberName}! Your demo registration was successful.`;

    joinForm.reset();
});


/* =========================
   AUTOMATIC FOOTER YEAR
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
