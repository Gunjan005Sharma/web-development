const questions = [
  {
    title: "Which keyword creates a whole-number variable?",
    code: ["#include <iostream>", "int main() {", "    score = 100;", "    return 0;", "}"],
    blank: "_____",
    answers: ["string", "float", "int", "bool"],
    correct: 2
  },
  {
    title: "Complete the code to print a message:",
    code: ["#include <iostream>", "int main() {", "    _____ << \"Hello!\";", "    return 0;", "}"],
    blank: "_____",
    answers: ["cout", "print", "cin", "output"],
    correct: 0
  },
  {
    title: "Complete the code to declare an integer variable:",
    code: ["#include <iostream>", "int main() {", "    _____ score = 100;", "    return 0;", "}"],
    blank: "_____",
    answers: ["double", "int", "string", "char"],
    correct: 1
  },
  {
    title: "Which symbol ends a C++ statement?",
    code: ["int main() {", "    int level = 1___", "    return 0;", "}"],
    blank: "1___",
    answers: [".", ":", ";", ","],
    correct: 2
  },
  {
    title: "Which library provides std::cout?",
    code: ["_____ ", "int main() {", "    std::cout << \"Quest!\";", "}"],
    blank: "_____",
    answers: ["#include <vector>", "#include <string>", "#include <iostream>", "#include <cmath>"],
    correct: 2
  }
];

let questionIndex = 2;
let selectedAnswer = null;
let answered = false;
let completed = false;
let xp = 1240;
let hearts = 5;
let streak = 12;

const answersEl = document.getElementById("answers");
const checkButton = document.getElementById("checkButton");
const feedbackEl = document.getElementById("feedback");
const codeBlock = document.getElementById("codeBlock");
const questionTitle = document.getElementById("questionTitle");
const questionNumber = document.getElementById("questionNumber");

function renderQuestion() {
  const question = questions[questionIndex];
  selectedAnswer = null;
  answered = false;
  questionTitle.textContent = question.title;
  questionNumber.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  checkButton.textContent = "Check Answer";
  checkButton.className = "check-button";
  checkButton.disabled = true;

  codeBlock.innerHTML = question.code.map((line, index) =>
    `<span class="line-number">${index + 1}</span><code>${line.replace("_____", '<span class="code-blank">_____</span>')}</code>`
  ).join("");

  answersEl.innerHTML = question.answers.map((answer, index) => `
    <button class="answer" type="button" data-index="${index}" role="radio" aria-checked="false">
      <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
      <span>${answer}</span>
    </button>
  `).join("");

  answersEl.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => selectAnswer(button));
  });
}

function selectAnswer(button) {
  if (answered) return;
  answersEl.querySelectorAll(".answer").forEach(answer => {
    answer.classList.remove("selected");
    answer.setAttribute("aria-checked", "false");
  });
  button.classList.add("selected");
  button.setAttribute("aria-checked", "true");
  selectedAnswer = Number(button.dataset.index);
  checkButton.disabled = false;
}

function checkAnswer() {
  if (completed) {
    completed = false;
    questionIndex = 0;
    renderQuestion();
    document.getElementById("chapterFill").style.width = "40%";
    document.getElementById("chapterProgress").textContent = "40%";
    return;
  }

  const question = questions[questionIndex];

  if (!answered) {
    answered = true;
    const buttons = answersEl.querySelectorAll(".answer");
    const chosen = buttons[selectedAnswer];
    const correct = selectedAnswer === question.correct;

    if (correct) {
      chosen.classList.add("correct");
      feedbackEl.textContent = "Correct! You earned 20 XP.";
      feedbackEl.className = "feedback success";
      xp += 20;
      streak += 1;
      document.getElementById("xp").textContent = xp.toLocaleString();
      document.getElementById("streak").textContent = streak;
      const blank = codeBlock.querySelector(".code-blank");
      if (blank) {
        blank.textContent = question.answers[question.correct];
        blank.classList.add("correct");
      }
    } else {
      chosen.classList.add("wrong");
      buttons[question.correct].classList.add("correct");
      feedbackEl.textContent = `Not quite. The answer is ${question.answers[question.correct]}.`;
      feedbackEl.className = "feedback error";
      hearts = Math.max(0, hearts - 1);
      document.getElementById("hearts").textContent = hearts;
    }

    checkButton.textContent = questionIndex === questions.length - 1 ? "Finish Chapter" : "Next Question";
    checkButton.className = "check-button next";
  } else {
    if (questionIndex < questions.length - 1) {
      questionIndex += 1;
      const progress = 40 + questionIndex * 12;
      document.getElementById("chapterFill").style.width = `${Math.min(progress, 100)}%`;
      document.getElementById("chapterProgress").textContent = `${Math.min(progress, 100)}%`;
      renderQuestion();
    } else {
      document.getElementById("chapterFill").style.width = "100%";
      document.getElementById("chapterProgress").textContent = "100%";
      completed = true;
      questionTitle.textContent = "Chapter complete!";
      questionNumber.textContent = "All challenges finished";
      codeBlock.innerHTML = '<span class="line-number">★</span><code>Excellent work, adventurer!</code>';
      answersEl.innerHTML = "";
      feedbackEl.textContent = "You mastered Variables & Data Types.";
      feedbackEl.className = "feedback success";
      checkButton.textContent = "Play Again";
    }
  }
}

checkButton.addEventListener("click", checkAnswer);

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");
    const view = item.dataset.view;
    document.getElementById("gameView").hidden = view !== "learn";
    document.getElementById("arenaView").hidden = view !== "arena";
    document.getElementById("leaderboardView").hidden = view !== "leaderboard";
  });
});

document.getElementById("soundButton").addEventListener("click", event => {
  event.currentTarget.classList.toggle("muted");
});

renderQuestion();
