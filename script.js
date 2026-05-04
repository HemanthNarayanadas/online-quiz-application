const questions = [
  {
    q: "What is Java?",
    options: ["Programming Language", "Operating System", "Browser", "Database"],
    answer: 0
  },
  {
    q: "Who developed Java?",
    options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: 0
  },
  {
    q: "What is JVM?",
    options: ["Java Virtual Machine", "Java Variable Method", "Joint Virtual Machine", "None"],
    answer: 0
  },
  {
    q: "Which keyword defines a class?",
    options: ["class", "define", "struct", "function"],
    answer: 0
  },
  {
    q: "Which method is entry point?",
    options: ["start()", "main()", "run()", "init()"],
    answer: 1
  }
];

let current = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  answered = false;
  const q = questions[current];

  document.getElementById("quiz-area").innerHTML = `
    <div class="q-text">Q${current + 1}. ${q.q}</div>
    <div class="options">
      ${q.options.map((opt, i) => 
        `<button class="opt-btn" onclick="checkAnswer(${i})">${opt}</button>`
      ).join("")}
    </div>

    <div class="nav">
      ${current > 0 ? `<button class="nav-btn" onclick="prevQuestion()">Previous</button>` : `<span></span>`}
      <button class="nav-btn" onclick="nextQuestion()">Next</button>
    </div>
  `;
}

function checkAnswer(selected) {
  if (answered) return;

  answered = true;
  const buttons = document.querySelectorAll(".opt-btn");
  let correct = questions[current].answer;

  buttons.forEach((btn, i) => {
    if (i === correct) btn.classList.add("correct");
    else if (i === selected) btn.classList.add("wrong");
  });

  if (selected === correct) score++;
}

function nextQuestion() {
  if (!answered) {
    alert("Please select an answer!");
    return;
  }

  if (current < questions.length - 1) {
    current++;
    loadQuestion();
  } else {
    showResult();
  }
}

function prevQuestion() {
  if (current > 0) {
    current--;
    loadQuestion();
  }
}

function showResult() {
  document.getElementById("quiz-area").innerHTML = `
    <h2>Quiz Completed!</h2>
    <div class="score-big">${score}/${questions.length}</div>
    <p>Your Score</p>
    <button class="nav-btn" onclick="restartQuiz()">Restart</button>
  `;
}

function restartQuiz() {
  current = 0;
  score = 0;
  loadQuestion();
}

loadQuestion();