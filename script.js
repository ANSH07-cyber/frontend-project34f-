
const allQuestions = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Tab Markup Language", "None"], correct: 0 },
  { question: "Who is making the Web standards?", options: ["Mozilla", "Google", "Microsoft", "The World Wide Web Consortium"], correct: 3 },
  { question: "Choose the correct HTML element for the largest heading:", options: ["<head>", "<h6>", "<heading>", "<h1>"], correct: 3 },
  { question: "What is the correct HTML for inserting an image?", options: ["<img src='img.jpg'>", "<image src='img.jpg'>", "<img href='img.jpg'>", "<img>img.jpg</img>"], correct: 0 },
  { question: "Which is the correct CSS syntax?", options: ["body {color: black}", "{body;color:black}", "body:color=black", "{body:color:black;}"], correct: 0 },
  { question: "How do you insert a comment in CSS?", options: ["// this is a comment", "<!-- this is a comment -->", "/* this is a comment */", "# this is a comment"], correct: 2 },
  { question: "Which property is used to change text color in CSS?", options: ["color", "text-color", "font-color", "background-color"], correct: 0 },
  { question: "How do you select an element with id 'header'?", options: [".header", "#header", "header", "*header"], correct: 1 },
  { question: "Where in an HTML document is the correct place to refer to an external style sheet?", options: ["In the <body> section", "At the end of the document", "In the <head> section", "Anywhere"], correct: 2 },
  { question: "Which HTML tag is used to define an internal style sheet?", options: ["<css>", "<style>", "<script>", "<link>"], correct: 1 },
  

  { question: "Which is the smallest heading?", options: ["<h1>", "<h3>", "<h6>", "<h10>"], correct: 2 },
  { question: "How do you make a list that lists the items with bullets?", options: ["<ul>", "<ol>", "<list>", "<dl>"], correct: 0 },
  { question: "What is the correct HTML for making a checkbox?", options: ["<checkbox>", "<input type='check'>", "<input type='checkbox'>", "<check>"], correct: 2 },
  { question: "What is the correct HTML for creating a hyperlink?", options: ["<a href='url'>Link</a>", "<link>url</link>", "<a>url</a>", "<href>url</href>"], correct: 0 },
  { question: "How can you open a link in a new tab/browser window?", options: ["<a href='url' new'>", "<a href='url' target='new'>", "<a href='url' target='_blank'>", "<a href='url' blank>"], correct: 2 },
  { question: "Which of these is a genuine HTML5 element?", options: ["<footer>", "<slider>", "<banner>", "<top>"], correct: 0 },
  { question: "In JavaScript, which of the following is a way to create a function?", options: ["function:myFunction()", "function myFunction()", "create myFunction()", "function = myFunction()"], correct: 1 },
  { question: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World')", "alertBox('Hello World')", "alert('Hello World')", "msgBox('Hello World')"], correct: 2 },
  { question: "How do you create a variable in JavaScript?", options: ["variable x = 5;", "var x = 5;", "v x = 5;", "x = 5;"], correct: 1 },
  { question: "Which event occurs when the user clicks on an HTML element?", options: ["onchange", "onclick", "onmouseclick", "onmouseover"], correct: 1 },

  
  { question: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], correct: 1 },
  { question: "2 + 2 × 3 = ?", options: ["12", "8", "10", "7"], correct: 1 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
  { question: "Who wrote Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "J.K. Rowling"], correct: 1 },
  { question: "How many days are there in a week?", options: ["5", "6", "7", "8"], correct: 2 },
  
];


let quizQuestions = [];
let currentQues = 0;
let answers = [];  
let timeLeft = 15 * 60;  
let timerId;


const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("prevBtn").addEventListener("click", prevQuestion);
document.getElementById("submitBtn").addEventListener("click", showResult);
document.getElementById("restartBtn").addEventListener("click", () => location.reload());


function startQuiz() {

  quizQuestions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 15);
  answers = new Array(15).fill(null);
  currentQues = 0;
  timeLeft = 15 * 60;

  startScreen.classList.add("d-none");
  quizScreen.classList.remove("d-none");

  startTimer();
  showQuestion();
}


function showQuestion() {
  const q = quizQuestions[currentQues];
  document.getElementById("qNum").textContent = currentQues + 1;
  document.getElementById("progress").textContent = currentQues + 1;
  document.getElementById("question").textContent = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "d-block";
    label.innerHTML = `
      <input type="radio" name="option" value="${index}" ${answers[currentQues] === index ? "checked" : ""}>
      <span>${String.fromCharCode(65 + index)}. ${option}</span>
    `;
    optionsDiv.appendChild(label);
  });

  optionsDiv.querySelectorAll("input").forEach(radio => {
    radio.addEventListener("change", () => {
      answers[currentQues] = parseInt(radio.value);
    });
  });

 
  document.getElementById("prevBtn").disabled = currentQues === 0;
  document.getElementById("nextBtn").textContent = currentQues === 14 ? "Finish" : "Next";
}


function nextQuestion() {
  if (currentQues < 14) {
    currentQues++;
    showQuestion();
  } else {
    showResult();
  }
}

function prevQuestion() {
  if (currentQues > 0) {
    currentQues--;
    showQuestion();
  }
}


function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    const min = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const sec = String(timeLeft % 60).padStart(2, '0');
    document.getElementById("timer").textContent = `${min}:${sec}`;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      showResult();
    }
  }, 1000);
}


function showResult() {
  clearInterval(timerId);

  let correct = 0;
  let attempted = 0;

  answers.forEach((ans, i) => {
    if (ans !== null) {
      attempted++;
      if (ans === quizQuestions[i].correct) correct++;
    }
  });

  const percentage = Math.round((correct / 15) * 100);

  document.getElementById("score").textContent = correct;
  document.getElementById("percent").textContent = percentage + "%";
  document.getElementById("attempted").textContent = attempted;
  document.getElementById("wrong").textContent = attempted - correct;

  quizScreen.classList.add("d-none");
  resultScreen.classList.remove("d-none");
}