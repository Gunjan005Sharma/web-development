const chapters = [
  {
    title: "Variables & Data Types",
    topic: "The Basics",
    questions: [
      {
        title: "Which keyword creates a whole-number variable?",
        code: ["int main() {", "    __BLANK__ score = 100;", "    return 0;", "}"],
        answers: ["string", "float", "int", "bool"],
        correct: 2
      },
      {
        title: "Complete the code to print a message:",
        code: ["#include <iostream>", "int main() {", "    __BLANK__ << \"Hello!\";", "    return 0;", "}"],
        answers: ["cout", "print", "cin", "output"],
        correct: 0
      },
      {
        title: "Which type is best for a number with decimals?",
        code: ["__BLANK__ temperature = 21.5;"],
        answers: ["int", "double", "bool", "char"],
        correct: 1
      },
      {
        title: "Which symbol ends a C++ statement?",
        code: ["int level = 1__BLANK__"],
        answers: [".", ":", ";", ","],
        correct: 2
      },
      {
        title: "Which header provides std::cout?",
        code: ["__BLANK__", "int main() {", "    std::cout << \"Quest!\";", "}"],
        answers: ["#include <vector>", "#include <string>", "#include <iostream>", "#include <cmath>"],
        correct: 2
      }
    ]
  },
  {
    title: "Operators",
    topic: "Making Moves",
    questions: [
      {
        title: "What is the result of 7 + 3 * 2?",
        code: ["int result = 7 + 3 * 2;"],
        answers: ["20", "13", "17", "Error"],
        correct: 1
      },
      {
        title: "Which operator checks whether two values are equal?",
        code: ["if (score __BLANK__ 100) { }"],
        answers: ["=", "==", "!=", "=>"],
        correct: 1
      },
      {
        title: "What does the % operator return?",
        code: ["int remainder = 10 % 3;"],
        answers: ["3", "1", "0", "10"],
        correct: 1
      },
      {
        title: "Which operator means logical AND?",
        code: ["if (ready __BLANK__ alive) { }"],
        answers: ["||", "&&", "!", "&"],
        correct: 1
      }
    ]
  },
  {
    title: "Conditionals",
    topic: "Choose Your Path",
    questions: [
      {
        title: "Which keyword starts a conditional branch?",
        code: ["__BLANK__ (coins > 0) {", "    openChest();", "}"],
        answers: ["when", "if", "for", "choose"],
        correct: 1
      },
      {
        title: "Which keyword handles the alternative branch?",
        code: ["if (hasKey) {", "    openDoor();", "} __BLANK__ {", "    findKey();", "}"],
        answers: ["otherwise", "else", "then", "case"],
        correct: 1
      },
      {
        title: "What is printed when lives is 0?",
        code: ["int lives = 0;", "if (lives > 0) cout << \"Play\";", "__BLANK__ cout << \"Game over\";"],
        answers: ["else", "while", "return", "break"],
        correct: 0
      },
      {
        title: "Which comparison means 'less than or equal to'?",
        code: ["if (level __BLANK__ 5) { }"],
        answers: ["=<", "<=", "=>", "=="],
        correct: 1
      }
    ]
  },
  {
    title: "Loops",
    topic: "Repeat & Explore",
    questions: [
      {
        title: "Which loop is handy when you know how many times to repeat?",
        code: ["__BLANK__ (int i = 0; i < 5; i++) {", "    collectCoin();", "}"],
        answers: ["if", "for", "switch", "return"],
        correct: 1
      },
      {
        title: "How many times does this loop run?",
        code: ["for (int i = 0; i < 3; i++) {", "    jump();", "}"],
        answers: ["2", "3", "4", "Forever"],
        correct: 1
      },
      {
        title: "Which keyword exits a loop immediately?",
        code: ["if (foundTreasure) __BLANK__;"],
        answers: ["skip", "break", "stop", "exit"],
        correct: 1
      },
      {
        title: "Which loop checks its condition before each iteration?",
        code: ["__BLANK__ (energy > 0) {", "    explore();", "}"],
        answers: ["while", "do", "repeat", "foreach"],
        correct: 0
      }
    ]
  },
  {
    title: "Functions",
    topic: "Build Your Toolkit",
    questions: [
      {
        title: "Which keyword sends a value back from a function?",
        code: ["int add(int a, int b) {", "    __BLANK__ a + b;", "}"],
        answers: ["give", "return", "break", "yield"],
        correct: 1
      },
      {
        title: "How do you call a function named startGame?",
        code: ["__BLANK__;"],
        answers: ["call startGame", "startGame()", "function startGame", "startGame[]"],
        correct: 1
      },
      {
        title: "What return type means a function returns no value?",
        code: ["__BLANK__ showInstructions() { }"],
        answers: ["empty", "null", "void", "none"],
        correct: 2
      },
      {
        title: "In this function, what is `name`?",
        code: ["void greet(string name) { }"],
        answers: ["A return type", "A parameter", "A loop", "A header"],
        correct: 1
      }
    ]
  }
];

let chapterIndex = 0;
let questionIndex = 0;
let selectedAnswer = null;
let answered = false;
let chapterCompleted = false;
let highestUnlockedChapter = 0;
let xp = 1240;
let hearts = 5;
let streak = 12;

const answersEl = document.getElementById("answers");
const checkButton = document.getElementById("checkButton");
const feedbackEl = document.getElementById("feedback");
const codeBlock = document.getElementById("codeBlock");
const questionTitle = document.getElementById("questionTitle");
const questionNumber = document.getElementById("questionNumber");
const chapterPath = document.getElementById("chapterPath");

function renderChapterPath() {
  chapterPath.innerHTML = '<div class="path-line"></div>' + chapters.map((chapter, index) => {
    const isComplete = index < highestUnlockedChapter;
    const isCurrent = index === chapterIndex;
    const isLocked = index > highestUnlockedChapter;
    const stateClass = isComplete ? "done" : isCurrent ? "current" : isLocked ? "locked" : "available";
    const marker = isComplete ? "✓" : index + 1;
    const disabled = isLocked ? "disabled" : "";
    return `<button class="path-node ${stateClass}" type="button" data-chapter="${index}" aria-label="${isLocked ? "Locked chapter" : "Open chapter"} ${index + 1}: ${chapter.title}" ${disabled}><span>${marker}</span><b>${chapter.title}</b></button>`;
  }).join("");

  chapterPath.querySelectorAll(".path-node:not(:disabled)").forEach(button => {
    button.addEventListener("click", () => startChapter(Number(button.dataset.chapter)));
  });
}

function updateProgress() {
  const chapter = chapters[chapterIndex];
  const progress = chapterCompleted ? 100 : Math.round(questionIndex / chapter.questions.length * 100);
  document.getElementById("chapterLabel").textContent = `Chapter ${chapterIndex + 1}`;
  document.getElementById("chapterProgress").textContent = `${progress}%`;
  document.getElementById("chapterFill").style.width = `${progress}%`;
  document.getElementById("chapterEyebrow").textContent = `Chapter ${chapterIndex + 1} · ${chapter.topic}`;
  document.getElementById("chapterTitle").textContent = chapter.title;
}

function renderQuestion() {
  const chapter = chapters[chapterIndex];
  const question = chapter.questions[questionIndex];
  selectedAnswer = null;
  answered = false;
  chapterCompleted = false;
  updateProgress();
  renderChapterPath();

  questionTitle.textContent = question.title;
  questionNumber.textContent = `Question ${questionIndex + 1} of ${chapter.questions.length}`;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  checkButton.textContent = "Check Answer";
  checkButton.className = "check-button";
  checkButton.disabled = true;

  codeBlock.innerHTML = question.code.map((line, index) =>
    `<span class="line-number">${index + 1}</span><code>${escapeHTML(line).replace("__BLANK__", '<span class="code-blank">_____</span>')}</code>`
  ).join("");

  answersEl.innerHTML = question.answers.map((answer, index) => `
    <button class="answer" type="button" data-index="${index}" role="radio" aria-checked="false">
      <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
      <span>${escapeHTML(answer)}</span>
    </button>
  `).join("");

  answersEl.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => selectAnswer(button));
  });
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function startChapter(index) {
  if (index > highestUnlockedChapter || index >= chapters.length) return;
  chapterIndex = index;
  questionIndex = 0;
  chapterCompleted = false;
  renderQuestion();
}

function selectAnswer(button) {
  if (answered || chapterCompleted) return;
  answersEl.querySelectorAll(".answer").forEach(answer => {
    answer.classList.remove("selected");
    answer.setAttribute("aria-checked", "false");
  });
  button.classList.add("selected");
  button.setAttribute("aria-checked", "true");
  selectedAnswer = Number(button.dataset.index);
  checkButton.disabled = false;
}

function completeChapter() {
  chapterCompleted = true;
  highestUnlockedChapter = Math.max(highestUnlockedChapter, chapterIndex + 1);
  renderChapterPath();
  updateProgress();
  questionTitle.textContent = "Chapter complete!";
  questionNumber.textContent = "All challenges finished";
  codeBlock.innerHTML = '<span class="line-number">★</span><code>Excellent work, adventurer!</code>';
  answersEl.innerHTML = "";
  feedbackEl.textContent = `You mastered ${chapters[chapterIndex].title}.`;
  feedbackEl.className = "feedback success";
  checkButton.disabled = false;
  checkButton.textContent = chapterIndex < chapters.length - 1 ? "Continue to Next Chapter" : "Replay Chapter";
  checkButton.className = "check-button next";
}

function checkAnswer() {
  if (chapterCompleted) {
    if (chapterIndex < chapters.length - 1) {
      startChapter(chapterIndex + 1);
    } else {
      startChapter(chapterIndex);
    }
    return;
  }

  const chapter = chapters[chapterIndex];
  const question = chapter.questions[questionIndex];

  if (!answered) {
    if (selectedAnswer === null) return;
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

    checkButton.textContent = questionIndex === chapter.questions.length - 1 ? "Finish Chapter" : "Next Question";
    checkButton.className = "check-button next";
  } else if (questionIndex < chapter.questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
  } else {
    completeChapter();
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
