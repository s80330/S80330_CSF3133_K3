// 4. Automatic Slideshow
let currentSlide = 0;
const slides = document.getElementsByClassName("slide");

function runSlideshow() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    currentSlide++;
    if (currentSlide > slides.length) {
        currentSlide = 1;
    }
    slides[currentSlide - 1].style.display = "block";
    setTimeout(runSlideshow, 3000);
}

runSlideshow();

// 6. Animated Skill Progress Bars
const progressBars = document.querySelectorAll(".progress-fill");
const replayBtn = document.getElementById("animate-skills-btn");

function animateProgressBars() {
    progressBars.forEach(function (bar) {
        bar.style.width = "0%";
        bar.textContent = "0%";
    });

    setTimeout(function () {
        progressBars.forEach(function (bar) {
            const target = bar.getAttribute("data-target");
            bar.style.width = target + "%";
            bar.textContent = target + "%";
        });
    }, 150);
}

animateProgressBars();
replayBtn.addEventListener("click", animateProgressBars);

// 7. Collapsible FAQ Section
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
        this.classList.toggle("active");
        const content = this.nextElementSibling;
        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }
    });
});

// 2. Form Submission Feedback
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const visitorName = document.getElementById("visitor-name").value;
    formFeedback.textContent = "Thank you, " + visitorName + "! Your message has been sent.";
    contactForm.reset();
});