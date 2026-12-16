/* ==========================================================================
   FutureTech Solutions — Interactive JavaScript Behaviors
   ========================================================================== */

// 1. Dynamic Footer Year
const yearEl = document.getElementById("footerYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 2. Services Page: Category Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceItems = document.querySelectorAll(".service-item");

if (filterButtons.length > 0) {
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      // Update active button style
      filterButtons.forEach(function (b) {
        b.classList.remove("btn-ft-primary");
        b.classList.add("btn-outline-secondary");
      });
      this.classList.remove("btn-outline-secondary");
      this.classList.add("btn-ft-primary");

      const category = this.getAttribute("data-filter");

      serviceItems.forEach(function (card) {
        if (category === "all" || card.getAttribute("data-category") === category) {
          card.classList.remove("d-none");
        } else {
          card.classList.add("d-none");
        }
      });
    });
  });
}

// 3. Services Page: Populate Service Detail Modal dynamically
const serviceModalEl = document.getElementById("serviceModal");
if (serviceModalEl) {
  serviceModalEl.addEventListener("show.bs.modal", function (event) {
    const triggerBtn = event.relatedTarget;
    if (!triggerBtn) return;

    const title = triggerBtn.getAttribute("data-title");
    const summary = triggerBtn.getAttribute("data-summary");
    const rate = triggerBtn.getAttribute("data-rate");

    document.getElementById("modalServiceTitle").textContent = title;
    document.getElementById("modalServiceSummary").textContent = summary;
    document.getElementById("modalServiceRate").textContent = rate;
  });
}

// 4. About Page: Animated Metric Counters
const counters = document.querySelectorAll(".stat-counter");
if (counters.length > 0) {
  counters.forEach(function (counter) {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(function () {
      current += step;
      if (current >= target) {
        counter.textContent = target + "+";
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, 30);
  });
}

// 5. Contact Page: Bootstrap Form Validation & Live Confirmation Message
const inquiryForm = document.getElementById("inquiryForm");
const inquirySuccess = document.getElementById("inquirySuccess");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!inquiryForm.checkValidity()) {
      inquiryForm.classList.add("was-validated");
      inquirySuccess.classList.add("d-none");
      return;
    }

    const clientName = document.getElementById("clientName").value.trim();
    const serviceChoice = document.getElementById("serviceChoice").value;

    document.getElementById("confirmName").textContent = clientName;
    document.getElementById("confirmService").textContent = serviceChoice;

    inquiryForm.classList.remove("was-validated");
    inquirySuccess.classList.remove("d-none");
    inquiryForm.reset();
  });
}