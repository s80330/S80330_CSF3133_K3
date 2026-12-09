// Select all required form fields, progress bar, and status message
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress");
const readyMsg = document.getElementById("ready-msg");
const form = document.getElementById("membership-form");

// Function to calculate and update form completion percentage (25% per field)
function updateProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Listen for typing or selection changes on each field
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle form submission
form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club!");
    form.reset();
    updateProgress();
});