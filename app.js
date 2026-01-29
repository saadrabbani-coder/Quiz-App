const quiz = [
    {
        question: "What type of language is JavaScript?",
        options: ["Markup Language", "Styling Language", "Programming Language", "Database Language"],
        answer: 2
    },
    {
        question: "Where does JavaScript mainly run?",
        options: ["Compiler", "Browser", "Text Editor", "Operating System"],
        answer: 1
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["int", "var", "string", "define"],
        answer: 1
    },
    {
        question: "Which keyword is used to create a function?",
        options: ["method", "function", "create", "define"],
        answer: 1
    },
    {
        question: "Array index in JavaScript starts from?",
        options: ["1", "0", "-1", "2"],
        answer: 1
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Method",
            "Digital Order Model",
            "Desktop Object Mode"
        ],
        answer: 0
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["onload", "onclick", "onchange", "onsubmit"],
        answer: 1
    },
    {
        question: "Which loop is used to repeat a block of code?",
        options: ["if", "switch", "for", "break"],
        answer: 2
    },
    {
        question: "What is the file extension of JavaScript?",
        options: [".java", ".js", ".html", ".css"],
        answer: 1
    },
    {
        question: "What does innerText do in JavaScript?",
        options: [
            "Deletes HTML",
            "Displays text inside an element",
            "Adds CSS",
            "Calls a function"
        ],
        answer: 1
    }
];

let index = 0;
let score = 0;

let question = document.getElementById("question");
let options = document.querySelectorAll(".option");
let optionText = document.querySelectorAll(".option-text");
let submit = document.getElementById("submit");
let result = document.getElementById("result");

loadQuestion();

function loadQuestion() {

    for (let i = 0; i < options.length; i++) {
        options[i].checked = false;
    }

    question.innerText = quiz[index].question;

    for (let i = 0; i < optionText.length; i++) {
        optionText[i].innerText = quiz[index].options[i];
    }
}

submit.onclick = function () {

    let selected = -1;

    for (let i = 0; i < options.length; i++) {
        if (options[i].checked) {
            selected = i;
        }
    }

    if (selected === -1) {
        alert("Please select an option");
        return;
    }

    if (selected === quiz[index].answer) {
        score++;
    }

    index++;

    if (index < quiz.length) {
        loadQuestion();
    } else {
    question.innerText = "Quiz Completed ";
    document.querySelector("ul").style.display = "none";
    submit.style.display = "none";
    result.innerText = "Your Score: " + score + " / " + quiz.length;
            restartBtn.style.display = "inline-block";

}

};

let restartBtn = document.getElementById("restart");

restartBtn.onclick = function () {
    index = 0;
    score = 0;

    document.querySelector("ul").style.display = "block";
    submit.style.display = "inline-block";
    restartBtn.style.display = "none";
    result.innerText = "";

    loadQuestion();
};
