const questions = [

{
    question:"Which language is used for styling?",
    answers:["HTML","CSS","Python","Java"],
    correct:1
},

{
    question:"Which tag is used for JavaScript?",
    answers:["script","js","javascript","code"],
    correct:0
},

{
    question:"Which is frontend language?",
    answers:["Java","C++","HTML","SQL"],
    correct:2
}

];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const scoreText = document.getElementById("score");

loadQuestion();

function loadQuestion(){

    answers.innerHTML = "";

    let q = questions[currentQuestion];

    question.innerText = q.question;

    q.answers.forEach((answer,index)=>{

        const btn = document.createElement("button");

        btn.innerText = answer;

        btn.onclick = ()=>checkAnswer(index,btn);

        answers.appendChild(btn);

    });

}

function checkAnswer(index,btn){

    if(index === questions[currentQuestion].correct){

        btn.classList.add("correct");

        score++;

    }
    else{

        btn.classList.add("wrong");

    }

}

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion < questions.length){

        loadQuestion();

    }
    else{

        showScore();

    }

});

function showScore(){

    question.innerText = "Quiz Finished";

    answers.innerHTML = "";

    nextBtn.style.display = "none";

    scoreText.innerText = "Your Score: " + score;

}