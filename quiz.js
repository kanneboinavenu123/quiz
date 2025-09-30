const quizdata = [
    {
        question: "what is the output of print(type([]))?",
        options: ["class 'dict'", "class 'list'", "class 'tuple'", "class 'set'"],
        answer: "class 'list'"
    },
    {
        question: "2. Which of the following is immutable?",
        options: ["list", "set", "tuple", "dictionary"],
        answer: "tuple"
    },
    {
        question: "3. What does len('Python') return?",
        options: ["5", "6", "7", "error"],
        answer: "7"
    },
    {
        question: "4. What will 2**3 return in Python?",
        options: ["5", "6", "8", "9"],
        answer: "8"
    },
    {
        question: "5. What is the correct file extension for Python files?",
        options: [".py", ".python", ".pt", ".p"],
        answer: ".py"
    },
    {
        question: "6. What is the output of bool(0)?",
        options: ["True", "False", "none", "error"],
        answer: "False"
    },
    {
        question: "7. Which keyword is used to define a function in Python?",
        options: ["function", "def", "func", "define"],
        answer: "def"
    },
    {
        question: "8. What is the result of 5 // 2?",
        options: ["2.5", "2", "3", "error"],
        answer: "2"
    },
    {
        question: "9. Which operator is used for string concatenation in Python?",
        options: ["+", "&", "*", "%"],
        answer: "+"
    },
    {
        question: "10. What does type({}) return?",
        options: ["class 'dict'", "class 'list'", "class 'tuple'", "class 'set'"],
        answer: "class 'set'"
    },
    {
        question: "11. How do you start a comment in Python?",
        options: ["//", "/*", "#", "--"],
        answer: "#"
    },
    {
        question: "12. What is the output of 3 * 'ab'?",
        options: ["ababab", "ab3", "error", "3ab"],
        answer: "ababab"
    },
    {
        question: "13. Which of the following is a Python tuple?",
        options: ["[1, 2, 3]", "(1, 2, 3)", "{1, 2, 3}", "{1: 'a', 2: 'b'}"],
        answer: "(1, 2, 3)"
    },
    {
        question: "14. What is the output of 10 % 3?",
        options: ["1", "2", "3", "0"],
        answer: "1"
    },
    {
        question: "15. Which method is used to add an element to a set in Python?",
        options: ["add()", "append()", "insert()", "extend()"],
        answer: "add()"
    },
    {
        question: "16. What is the output of 'Hello'.lower()?",
        options: ["HELLO", "hello", "Hello", "hELLO"],
        answer: "hello"
    },
    {
        question: "17. Which of the following is used to handle exceptions in Python?",
        options: ["try-except", "if-else", "for-while", "switch-case"],
        answer: "try-except"
    },
    {
        question: "18. What is the output of 4 == 4.0?",
        options: ["True", "False", "none", "error"],
        answer: "True"
    },
    {
        question: "19. Which of the following is a valid variable name in Python?",
        options: ["1variable", "variable_name", "variable-name", "variable name"],
        answer: "variable_name"
    },
    {
        question: "20. What is the output of list('abc')?",
        options: ["['a', 'b', 'c']", "'abc'", "['abc']", "error"],
        answer: "['a', 'b', 'c']"
    },
];
let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quizdata[currentQuestion];
    document.getElementById("question").textContent = q.question;

    const optionsDIV = document.getElementById("options");
    optionsDIV.innerHTML = "";

    q.options.forEach((options) => {
        const div = document.createElement("div");
        div.className = "option";
        div.innerHTML = `
    <label>
    <input type="radio" name="option" value="${options}">${options}
    </label>
    `;
        optionsDIV.appendChild(div);
    });

    document.getElementById("result").textContent = "";
}
function nextQuestion() {

    const selected = document.querySelector('input[name="option"]:checked');
    if (!selected) {
        alert("please select an option!");
        return;
    }
    const answer = selected.value;
    if (answer === quizdata[currentQuestion].answer);
    {
        score++;
    }
    currentQuestion++;
    if (currentQuestion < quizdata.length) {
        loadQuestion();
    }
    else {
        document.getElementById("quiz-container").style.display = "visible";
        document.getElementById("question").textContent = "quiz completed";
        document.getElementById("options").innerHTML = "";
        document.getElementById("result").textContent = `your score is${score}/${quizdata.length}`;
    }
}
loadQuestion();

