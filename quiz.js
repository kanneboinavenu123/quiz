const quizdata=[
    {
        question:"what is the output of print(type([]))?",
        options:["class 'dict'","class 'list'","class 'tuple'","class 'set'"],
        answer:"class 'list'"
    },
    {
        question:"2. Which of the following is immutable?",
        options:["list","set","tuple","dictionary"],
        answer: "tuple"
    },
    {
        question:"3. What does len('Python') return?",
        options:["5","6","7","error"],
        answer:"7"
    },
    {
        question:"4. What will 2**3 return in Python?",
        options:["5", "6","8","9"],
        answer:"8"
    },
    {
        question:"5. What is the correct file extension for Python files?",
        options:[".py",".python",".pt",".p"],
        answer:".py"
    },
    {
        question:"6. What is the output of bool(0)?",
        options:["True","False","none","error"],
        answer:"False"
    },
    {
        question:"7. Which keyword is used to define a function in Python?",
        options:["function","def","func","define"],
        answer:"def"
    },
    {
        question:"8. What is the result of 5 // 2?",
        options:["2.5","2","3","error"],
        answer:"2"
    },
    {
        question:"9. Which operator is used for string concatenation in Python?",
        options:["+","&","*","%"],
        answer:"+"
    },
    {
        question:"10. What does type({}) return?",
        options:["class 'dict'","class 'list'","class 'tuple'","class 'set'"],
        answer:"class 'set'"
    },
];
let currentQuestion=0;
let score=0;

function loadQuestion(){
const q=quizdata[currentQuestion];
document.getElementById("question").textContent=q.question;

const optionsDIV=document.getElementById("options");
optionsDIV.innerHTML="";

q.options.forEach((options)=>{
const div=document.createElement("div");
div.className="option";
div.innerHTML=`
    <label>
    <input type="radio" name="option" value="${options}">${options}
    </label>
    `;
optionsDIV.appendChild(div);
});

document.getElementById("result").textContent="";
}
function nextQuestion(){

const selected=document.querySelector('input[name="option"]:checked');
if(!selected){
    alert("please select an option!");
    return;
}
const answer=selected.value;
if(answer===quizdata[currentQuestion].answer);
{
score++;
}
currentQuestion++;
if(currentQuestion<quizdata.length)
{
loadQuestion();
}
else{
    document.getElementById("quiz-container").style.display="visible";
    document.getElementById("question").textContent="quiz completed";
    document.getElementById("options").innerHTML="";
    document.getElementById("result").textContent=`your score is${score}/${quizdata.length}`;
}
}
loadQuestion();

