// quiz.js

const readline = require("readline");

// Create CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Quiz questions array (array of objects)
const questions = [
  {
    question: "What does CLI stand for?",
    choices: ["A) Command Line Interface", "B) Computer Language Input", "C) Code Logic Interpreter"],
    correctAnswer: "A"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    choices: ["A) var", "B) let", "C) const"],
    correctAnswer: "C"
  },
  {
    question: "Which array method is used to transform elements?",
    choices: ["A) filter", "B) map", "C) reduce"],
    correctAnswer: "B"
  }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timer;

// Start the quiz
function startQuiz() {
  console.log("\n🧠 Welcome to the JavaScript CLI Trivia Game!");
  console.log("You have 30 seconds to answer all questions.\n");

  startTimer();
  askQuestion();
}

// Timer using asynchronous JavaScript
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    process.stdout.write(`⏱ Time Left: ${timeLeft}s\r`);

    if (timeLeft <= 0) {
      clearInterval(timer);
      console.log("\n\n⏰ Time's up!");
      endQuiz();
    }
  }, 1000);
}

// Ask current question
function askQuestion() {
  if (currentQuestionIndex >= questions.length) {
    endQuiz();
    return;
  }

  const currentQuestion = questions[currentQuestionIndex];
  console.log(`\n\nQuestion ${currentQuestionIndex + 1}: ${currentQuestion.question}`);

  currentQuestion.choices.forEach(choice => {
    console.log(choice);
  });

  rl.question("\nYour answer (A, B, or C): ", handleAnswer);
}

// Handle user input
function handleAnswer(answer) {
  const currentQuestion = questions[currentQuestionIndex];

  if (answer.toUpperCase() === currentQuestion.correctAnswer) {
    console.log("✅ Correct!");
    score++;
  } else {
    console.log(`❌ Incorrect. The correct answer was ${currentQuestion.correctAnswer}.`);
  }

  currentQuestionIndex++;
  askQuestion();
}

// End quiz and display results
function endQuiz() {
  clearInterval(timer);
  rl.close();

  console.log("\n🎉 Quiz Over!");
  console.log(`Your final score: ${score} / ${questions.length}`);

  // Array iteration method (reduce)
  const percentage = questions.reduce(() => {
    return Math.round((score / questions.length) * 100);
  }, 0);

  console.log(`Score Percentage: ${percentage}%`);
}

// Start the game
startQuiz();
