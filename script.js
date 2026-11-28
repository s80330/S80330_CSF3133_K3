// Questions Array storing questions, options, and the correct answer
const questions = [
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<script>", "<js>", "<link>", "<javascript>"],
        answer: "<script>"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: "color"
    },
    {
        question: "Which method selects an HTML element by its id in JavaScript?",
        options: ["getElementByClass()", "getElementById()", "querySelectorAll()", "getElementsByName()"],
        answer: "getElementById()"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tabular Markup Language",
            "None of these"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which JavaScript function rounds a number down to the nearest integer?",
        options: ["Math.round()", "Math.ceil()", "Math.floor()", "Math.random()"],
        answer: "Math.floor()"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

// Randomly shuffles the questions array
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}

// Sets and runs a countdown timer for each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    document.getElementById("timer").innerText = timeLeft;

    timerInterval = setInterval(function () {
        timeLeft--;
        document.getElementById("timer").innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (!answered) {
                answered = true;
                const correctAnswer = questions[currentQuestionIndex].answer;
                const feedbackEl = document.getElementById("feedback");
                feedbackEl.innerText = "Time's up! Incorrect. Correct answer: " + correctAnswer;
                feedbackEl.style.color = "red";
                document.getElementById("submit-btn").disabled = true;
                document.getElementById("next-btn").disabled = false;
            }
        }
    }, 1000);
}

// Displays the current question and answer options
function displayQuestion() {
    answered = false;
    const currentQ = questions[currentQuestionIndex];
    document.getElementById("question-text").innerText =
        "Q" + (currentQuestionIndex + 1) + ". " + currentQ.question;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    for (let i = 0; i < currentQ.options.length; i++) {
        const label = document.createElement("label");
        label.className = "option-item";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quizOption";
        radio.value = currentQ.options[i];

        label.appendChild(radio);
        label.appendChild(document.createTextNode(currentQ.options[i]));
        optionsContainer.appendChild(label);
    }

    document.getElementById("feedback").innerText = "";
    document.getElementById("submit-btn").disabled = false;
    document.getElementById("next-btn").disabled = true;
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    if (answered) return;

    const selectedOption = document.querySelector('input[name="quizOption"]:checked');
    if (!selectedOption) {
        alert("Please select an answer first.");
        return;
    }

    answered = true;
    clearInterval(timerInterval);

    const userAnswer = selectedOption.value;
    const correctAnswer = questions[currentQuestionIndex].answer;
    const feedbackEl = document.getElementById("feedback");

    if (userAnswer === correctAnswer) {
        score++;
        feedbackEl.innerText = "Correct!";
        feedbackEl.style.color = "green";
    } else {
        feedbackEl.innerText = "Incorrect! The correct answer is: " + correctAnswer;
        feedbackEl.style.color = "red";
    }

    document.getElementById("score-display").innerText = "Score: " + score;
    document.getElementById("submit-btn").disabled = true;
    document.getElementById("next-btn").disabled = false;
}

// Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;
    document.getElementById("score-display").innerText = "Score: " + score;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        clearInterval(timerInterval);
        document.getElementById("quiz-section").innerHTML =
            "<h2>Quiz Completed!</h2><p>Thank you for taking the quiz.</p><button onclick='startQuiz()'>Restart Quiz</button>";
        document.getElementById("feedback").innerText = "";
        document.getElementById("score-display").innerText =
            "Final Score: " + score + " / " + questions.length;
    }
}

// Starts the quiz by shuffling questions, displaying the first question, and starting the timer
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById("score-display").innerText = "Score: 0";

    // Restore quiz-section HTML if restarting after completion
    document.getElementById("quiz-section").innerHTML =
        '<div class="timer-bar">Time Left: <span id="timer">15</span>s</div>' +
        '<h2 id="question-text"></h2>' +
        '<div id="options-container"></div>' +
        '<div class="controls">' +
        '<button id="submit-btn" onclick="checkAnswer()">Submit Answer</button>' +
        '<button id="next-btn" onclick="nextQuestion()" disabled>Next Question</button>' +
        '</div>';

    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Initialize quiz when page loads
window.onload = startQuiz;