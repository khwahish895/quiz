const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        answer: 3
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "float"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

loadQuestion();

function loadQuestion() {
    resetOptions();
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;

    optionButtons.forEach((btn, index) => {
        btn.textContent = q.options[index];
    });
}

function checkAnswer(selectedIndex) {
    const correctIndex = questions[currentQuestion].answer;

    optionButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        optionButtons[selectedIndex].classList.add("correct");
        score++;
    } else {
        optionButtons[selectedIndex].classList.add("wrong");
        optionButtons[correctIndex].classList.add("correct");
    }

    nextBtn.style.display = "block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
        nextBtn.style.display = "none";
    } else {
        showScore();
    }
}

function showScore() {
    quiz.innerHTML = "";
    scoreEl.textContent = `🎉 Your Score: ${score} / ${questions.length}`;
}

function resetOptions() {
    optionButtons.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove("correct", "wrong");
    });
}
