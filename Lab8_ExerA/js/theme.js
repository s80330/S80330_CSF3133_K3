// 1. Set current year automatically in the footer
const yearSpan = document.getElementById("currentYear");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 2. Close mobile navigation menu automatically after clicking a link
const navCollapseEl = document.getElementById("resortNav");
const navLinks = document.querySelectorAll("#resortNav .nav-link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    // Highlight clicked link as active
    navLinks.forEach(function (item) {
      item.classList.remove("active");
    });
    this.classList.add("active");

    // Collapse mobile menu if open
    if (navCollapseEl && navCollapseEl.classList.contains("show")) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
      bsCollapse.hide();
    }
  });
});

// 3. Highlight active navigation link based on scroll position
const sections = document.querySelectorAll("header[id], section[id]");
window.addEventListener("scroll", function () {
  let currentId = "home";
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentId) {
      link.classList.add("active");
    }
  });
});

// 4. Pre-select room in the Booking Enquiry dropdown when clicking "Book" on a card
const roomSelect = document.getElementById("roomType");
document.querySelectorAll(".select-room-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const chosenRoom = this.getAttribute("data-room");
    if (roomSelect && chosenRoom) {
      roomSelect.value = chosenRoom;
    }
  });
});

// 5. Bootstrap Form Validation & Success Alert
const bookingForm = document.getElementById("bookingForm");
const bookingSuccessAlert = document.getElementById("bookingSuccessAlert");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!bookingForm.checkValidity()) {
      bookingForm.classList.add("was-validated");
      bookingSuccessAlert.classList.add("d-none");
      return;
    }

    // Valid submission
    bookingForm.classList.remove("was-validated");
    bookingSuccessAlert.classList.remove("d-none");
    bookingForm.reset();
  });
}