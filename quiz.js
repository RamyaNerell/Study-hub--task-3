const quizData = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "2. Which CSS property changes text color?",
        options: [
            "font-color",
            "background-color",
            "color",
            "text-style"
        ],
        answer: 2
    },

    {
        question: "3. Which keyword declares a variable in JavaScript?",
        options: [
            "int",
            "String",
            "let",
            "define"
        ],
        answer: 2
    },

    {
        question: "4. Which symbol is used for comments in JavaScript?",
        options: [
            "<!-- -->",
            "//",
            "**",
            "##"
        ],
        answer: 1
    },

    {
        question: "5. Which method displays a message box?",
        options: [
            "print()",
            "console.log()",
            "alert()",
            "display()"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;

// Load first question
loadQuestion();

function loadQuestion() {

    document.getElementById("question").innerHTML =
        quizData[currentQuestion].question;

    document.getElementById("op0").innerHTML =
        quizData[currentQuestion].options[0];

    document.getElementById("op1").innerHTML =
        quizData[currentQuestion].options[1];

    document.getElementById("op2").innerHTML =
        quizData[currentQuestion].options[2];

    document.getElementById("op3").innerHTML =
        quizData[currentQuestion].options[3];
}

// Check Answer
function checkAnswer(selected) {

    if (selected == quizData[currentQuestion].answer) {
        score++;
    }

    // Disable buttons after selection
    let buttons = document.getElementsByClassName("option");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }
}

// Next Question
function nextQuestion() {

    let buttons = document.getElementsByClassName("option");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = false;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {

        loadQuestion();

    } else {

        document.getElementById("quiz").style.display = "none";

        document.getElementById("result").style.display = "block";

        document.getElementById("score").innerHTML =
            "Your Score: " + score + " / " + quizData.length;
    }
}

// Restart Quiz
function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").style.display = "block";

    document.getElementById("result").style.display = "none";

    loadQuestion();
}