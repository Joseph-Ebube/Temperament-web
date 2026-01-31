/* ================================
   IMPORTS
================================ */
import { stage1Questions } from "./data/stage1-questions.js";
import { stage2Questions } from "./data/stage2-questions.js";
import { calculateResult, generateReason } from "./scoring.js";


/* ================================
   APP STATE (Single Source of Truth)
================================ */
const appState = {
  stage: "stage1", // stage1 | stage2
  currentQuestion: 0,
  answers: {
    stage1: [],
    stage2: []
  }
};

/* ================================
   DOM ELEMENTS
================================ */
const welcomeScreen = document.getElementById("welcome-screen");
const startBtn = document.getElementById("start-btn");

const questionCard = document.getElementById("question-card");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const progressText = document.getElementById("progress-text");

const resultScreen = document.getElementById("result-screen");
const primaryTemp = document.getElementById("primary-temp");
const secondaryTemp = document.getElementById("secondary-temp");
const resultExplanation = document.getElementById("result-explanation");
const stage2Btn = document.getElementById("stage2-btn");
const backHomeBtn = document.getElementById("back-home-btn");



function showStage1EndButtons() {
  stage2Btn.style.display = "inline-block"; // Take Stage 2
  backHomeBtn.style.display = "inline-block"; // Back to Home
}

function showStage2EndButtons() {
  stage2Btn.style.display = "none"; // Hide Stage 2 button after stage2
  backHomeBtn.style.display = "inline-block";
}

function hideAllEndButtons() {
  stage2Btn.style.display = "none";
  backHomeBtn.style.display = "none";
}


/* ================================
   HELPERS
================================ */
function getCurrentQuestions() {
  return appState.stage === "stage1"
    ? stage1Questions
    : stage2Questions;
}

/* ================================
   START ASSESSMENT
================================ */
startBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("opacity-0");

  setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    showQuestion();
  }, 400);
});

/* ================================
   RENDER QUESTION
================================ */
function showQuestion() {
  hideAllEndButtons(); // hide buttons whenever showing a question

  const questions = getCurrentQuestions();
  const current = questions[appState.currentQuestion];

  questionText.textContent = current.question;
  progressText.textContent = `Question ${appState.currentQuestion + 1} of ${questions.length}`;

  optionsContainer.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option.text;
    btn.className =
      "w-full text-left px-4 py-3 bg-gray-100 rounded-lg hover:bg-blue-100 transition-all duration-200";

    btn.onclick = () => selectAnswer(option.value);
    optionsContainer.appendChild(btn);
  });

  questionCard.classList.remove("hidden");
  requestAnimationFrame(() => questionCard.classList.add("opacity-100"));
}

/* ================================
   HANDLE ANSWER
================================ */
function selectAnswer(value) {
  appState.answers[appState.stage].push(value);

  questionCard.classList.remove("opacity-100");

  setTimeout(() => {
    appState.currentQuestion++;

    const questions = getCurrentQuestions();
    if (appState.currentQuestion < questions.length) {
      showQuestion();
    } else {
      appState.stage === "stage1"
        ? showStage1Result()
        : showFinalResult();
    }
  }, 300);
}

/* ================================
   STAGE 1 RESULT
================================ */
function showStage1Result() {
  questionCard.classList.add("hidden");

  const result = calculateResult(appState.answers.stage1);

  primaryTemp.textContent = `Primary Temperament: ${result.primary}`;
  secondaryTemp.textContent = `Secondary Temperament: ${result.secondary}`;

resultExplanation.textContent =
  "This result gives you an overview of your primary and secondary temperament. If it doesn’t fully resonate or you want a deeper understanding of your behavioral patterns, you can take a more detailed assessment to explore your underlying traits.";

  resultScreen.classList.remove("hidden");
  requestAnimationFrame(() => resultScreen.classList.add("opacity-100"));
  showStage1EndButtons(); // show Stage 2 + Back to Home

}

/* ================================
   STAGE 2 TRIGGER
================================ */
stage2Btn.addEventListener("click", () => {
  resultScreen.classList.remove("opacity-100");

  setTimeout(() => {
    resultScreen.classList.add("hidden");

    appState.stage = "stage2";
    appState.currentQuestion = 0;

    showQuestion();
  }, 300);
});

/* ================================
   FINAL RESULT (STAGE 1 + 2)
================================ */
function showFinalResult() {
  questionCard.classList.add("hidden");

  const combinedAnswers = [
    ...appState.answers.stage1,
    ...appState.answers.stage2
  ];

  const result = calculateResult(combinedAnswers);
  const reason = generateReason(result.primary, result.secondary);

  primaryTemp.textContent = `Primary Temperament: ${result.primary}`;
  secondaryTemp.textContent = `Secondary Temperament: ${result.secondary}`;
  resultExplanation.textContent = reason;

  resultScreen.classList.remove("hidden");
  requestAnimationFrame(() => resultScreen.classList.add("opacity-100"));
  showStage2EndButtons(); // hide Stage 2, show Back to Home

}
backHomeBtn.addEventListener("click", () => {
  window.location.href = "index.html"; // replace with homepage path
});
