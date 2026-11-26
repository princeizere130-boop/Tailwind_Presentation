
/* =================================
   SLIDE PRESENTATION NAVIGATION
================================= */

const slides = document.querySelectorAll(".slide");
const counter = document.getElementById("slideCounter");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextSlideBtn = document.getElementById("nextBtn");

let currentSlide = 0;

function showSlide(index) {
    if (index < 0 || index >= slides.length) return;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });

    currentSlide = index;

    counter.textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

    progressBar.style.width =
        `${((index + 1) / slides.length) * 100}%`;

    prevBtn.disabled = index === 0;
    nextSlideBtn.disabled = index === slides.length - 1;
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
    } else {
        document.exitFullscreen?.();
    }
}

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") changeSlide(1);
    if (event.key === "ArrowLeft") changeSlide(-1);
});


/* =================================
   INTERACTIVE TAILWIND CSS QUIZ
================================= */

const questions = [
    {
        question: "What is the main purpose of @apply?",
        options: [
            "Create reusable CSS classes",
            "Create responsive breakpoints",
            "Import JavaScript files",
            "Define HTML elements"
        ],
        answer: 0,
        explanation:
            "@apply combines Tailwind utility classes inside a CSS rule."
    },
    {
        question: "What is the purpose of @layer?",
        options: [
            "Create JavaScript functions",
            "Organize CSS into cascade layers",
            "Connect a database",
            "Create HTML forms"
        ],
        answer: 1,
        explanation:
            "@layer organizes CSS rules into layers."
    },
    {
        question: "What does theme() access?",
        options: [
            "Database records",
            "JavaScript events",
            "Theme configuration values",
            "HTML attributes"
        ],
        answer: 2,
        explanation:
            "theme() accesses configured theme values such as colors and spacing."
    },
    {
        question: "What is screen() associated with in Tailwind v3?",
        options: [
            "Database connections",
            "Image optimization",
            "JavaScript functions",
            "Responsive screen breakpoint values"
        ],
        answer: 3,
        explanation:
            "screen() is a Tailwind v3 function for accessing configured screen breakpoints."
    },
    {
        question: "Which syntax imports Tailwind CSS v4?",
        options: [
            '@import "tailwindcss";',
            "@tailwind base;",
            "@import javascript;",
            "@layer tailwind;"
        ],
        answer: 0,
        explanation:
            'Tailwind CSS v4 uses @import "tailwindcss"; as its main stylesheet entry.'
    }
];

let currentQuestion = 0;
let score = 0;
let selected = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const numberElement = document.getElementById("question-number");
const progressText = document.getElementById("progress-text");
const quizProgressBar = document.getElementById("progress-bar");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const resultElement = document.getElementById("result");


function loadQuestion() {
    selected = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    numberElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    quizProgressBar.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;

    feedback.textContent = "";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See Results →"
            : "Next Question →";

    optionsElement.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}


function selectAnswer(index) {
    if (selected) return;

    selected = true;

    const q = questions[currentQuestion];

    const buttons =
        optionsElement.querySelectorAll(".option");

    buttons[index].classList.add("selected");

    if (index === q.answer) {
        score++;

        buttons[index].classList.add("correct");

        feedback.textContent =
            "Correct! " + q.explanation;
    } else {
        buttons[index].classList.add("wrong");

        buttons[q.answer].classList.add("correct");

        feedback.textContent =
            "Incorrect. Correct answer: " +
            q.options[q.answer] +
            ". " +
            q.explanation;
    }

    nextButton.disabled = false;
}


nextButton.addEventListener("click", () => {
    if (!selected) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});


function showResults() {
    questionElement.classList.add("hidden");
    optionsElement.classList.add("hidden");
    numberElement.classList.add("hidden");
    progressText.classList.add("hidden");

    quizProgressBar.parentElement.classList.add("hidden");

    feedback.classList.add("hidden");
    nextButton.classList.add("hidden");

    resultElement.classList.remove("hidden");

    let message;

    if (score >= 4) {
        message = "Excellent work!";
    } else if (score >= 3) {
        message = "Good effort! Keep learning.";
    } else {
        message = "Keep practicing and improve your knowledge.";
    }

    resultElement.innerHTML = `
        <h3>${score} / ${questions.length}</h3>
        <p>You have completed the Tailwind CSS quiz!</p>
        <p>${message}</p>
        <button class="primary-btn" id="restart-btn">
            Try Again
        </button>
    `;

    document.getElementById("restart-btn")
        .addEventListener("click", restartQuiz);
}


function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    questionElement.classList.remove("hidden");
    optionsElement.classList.remove("hidden");
    numberElement.classList.remove("hidden");
    progressText.classList.remove("hidden");

    quizProgressBar.parentElement.classList.remove("hidden");

    feedback.classList.remove("hidden");
    nextButton.classList.remove("hidden");

    resultElement.classList.add("hidden");

    loadQuestion();
}


/* START PRESENTATION AND QUIZ */

showSlide(0);
loadQuestion();
