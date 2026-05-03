const questions = [
    {
        question: "What does OOP stand for?",
        options: ["Object Oriented Programming", "Open Oriented Program", "Object Order Processing", "None of these"],
        answer: 0
    },
    {
        question: "Which keyword is used to create a class in Java?",
        options: ["object", "class", "Class", "create"],
        answer: 1
    },
    {
        question: "What is the output of 10 % 3 in Java?",
        options: ["3", "1", "0", "2"],
        answer: 1
    },
    {
        question: "Which of these is not a primitive data type in Java?",
        options: ["int", "boolean", "String", "char"],
        answer: 2
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "None"],
        answer: 0
    },
    {
        question: "Which tag is used for the largest heading in HTML?",
        options: ["h6", "h3", "heading", "h1"],
        answer: 3
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-color", "text-color", "color", "foreground"],
        answer: 2
    },
    {
        question: "What does SQL stand for?",
        options: ["Structured Query Language", "Simple Query Language", "Strong Question Language", "System Query Logic"],
        answer: 0
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: 2
    },
    {
        question: "What is the correct way to declare a variable in JavaScript?",
        options: ["variable x = 5", "v x = 5", "let x = 5", "int x = 5"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timerInterval;
let timeLeft = 15;

const startScreen   = document.getElementById('start-screen');
const quizScreen    = document.getElementById('quiz-screen');
const resultScreen  = document.getElementById('result-screen');
const startBtn      = document.getElementById('start-btn');
const nextBtn       = document.getElementById('next-btn');
const restartBtn    = document.getElementById('restart-btn');
const questionText  = document.getElementById('question-text');
const questionCount = document.getElementById('question-count');
const timerDisplay  = document.getElementById('timer');
const optionBtns    = document.querySelectorAll('.option-btn');
const scoreText     = document.getElementById('score-text');
const resultMessage = document.getElementById('result-message');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestion];
    questionText.textContent = q.question;
    questionCount.textContent = `Question ${currentQuestion + 1}/${questions.length}`;

    optionBtns.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });

    nextBtn.classList.add('hidden');
    startTimer();
}

function startTimer() {
    timeLeft = 15;
    timerDisplay.textContent = timeLeft;
    timerDisplay.className = '';

    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 10) timerDisplay.className = 'warning';
        if (timeLeft <= 5)  timerDisplay.className = 'danger';

        if (timeLeft === 0) {
            clearInterval(timerInterval);
            disableOptions();
            nextBtn.classList.remove('hidden');
        }
    }, 1000);
}

function disableOptions() {
    optionBtns.forEach((btn, index) => {
        btn.disabled = true;
        if (index === questions[currentQuestion].answer) {
            btn.classList.add('correct');
        }
    });
}

optionBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        clearInterval(timerInterval);
        const correct = questions[currentQuestion].answer;

        if (index === correct) {
            btn.classList.add('correct');
            score++;
        } else {
            btn.classList.add('wrong');
            optionBtns[correct].classList.add('correct');
        }

        disableOptions();
        nextBtn.classList.remove('hidden');
    });
});

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreText.textContent = `You scored ${score} out of ${questions.length}`;

    if (score >= 8) {
        resultMessage.textContent = "Excellent! You are well prepared!";
        resultMessage.style.color = "#16a085";
    } else if (score >= 5) {
        resultMessage.textContent = "Good job! Keep practicing!";
        resultMessage.style.color = "#e67e22";
    } else {
        resultMessage.textContent = "Keep studying and try again!";
        resultMessage.style.color = "#e94560";
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}