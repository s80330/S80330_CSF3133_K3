// Error 1 (grade.html, Line 9): Missing "return" in onsubmit="checkMark()" caused the form to reload and the result to disappear immediately.
// Error 2 (grade.html, Line 17): Function call onclick="showtable()" had a lowercase 't' instead of "showTable()".
// Error 3 (grade.html, Line 19): Script src pointed to "grades.js" instead of "grade.js".
// Error 4 (grade.js, Line 2 & 3): Missing "=" assignment operators when declaring variables 'name' and 'mark'.
// Error 5 (grade.js, Line 3): Mismatched closing parenthesis ")" instead of "]" in document.forms["gradeForm"]["mark"].value.
// Error 6 (grade.js, Line 4): Used single "=" (assignment) instead of "===" (comparison) in if (name === "").
// Error 7 (grade.js, Line 7): Used "isNan(mark)" with lowercase 'n' instead of "isNaN(mark)", and placed the alert outside/wrong order relative to validation.
// Error 8 (grade.js, Line 14): Used "&&" instead of "||" in if (mark < 0 || mark > 100), making out-of-range validation impossible.
// Error 9 (grade.js, Line 19, 23, 24, 26): Missing "=" in grade = "A", missing ")" in else if (mark >= 50), lowercase "c" instead of "C", and missing "=" in grade = "F".
// Error 10 (grade.js, Line 28 & 29): Wrong capitalization "getElementByID" instead of "getElementById", missing "=" operator, and missing quotes around " got grade ".
// Error 11 (grade.js, Line 30): British spelling "style.colour" instead of "style.color".
// Error 12 (grade.js, Line 38 & 40 & 42): Loop started at i = 1 instead of i = 0 (skipping grade A), closing "</table>" was placed inside the loop, and "innerHtml" had wrong capitalization instead of "innerHTML".

// Validate inputs, calculate grade, style result color, and display checked date/time
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check for empty mark (Part 2 Extension)
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check for non-numeric value
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = parseInt(markInput);

    // Check for out-of-range mark
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and set text colour according to grade (Part 2 Extension)
    let grade;
    let resultElement = document.getElementById("result");

    if (mark >= 80) {
        grade = "A";
        resultElement.style.color = "green";
    } else if (mark >= 65) {
        grade = "B";
        resultElement.style.color = "green";
    } else if (mark >= 50) {
        grade = "C";
        resultElement.style.color = "orange";
    } else {
        grade = "F";
        resultElement.style.color = "red";
    }

    // Display grade result and current date/time (Part 2 Extension)
    resultElement.innerHTML = name + " got grade " + grade;
    document.getElementById("checkedTime").innerHTML = "Checked on: " + Date();

    // Return false so the form does not refresh and clear the output
    return false;
}

// Generate a random whole number from 0 to 100 into the mark field (Part 2 Extension)
function randomMark() {
    let randomVal = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomVal;
}

// Display the full grade table with all four grades (A, B, C, F)
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}