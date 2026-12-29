const chapters = [
  {
    title: "Variables & Data Types",
    topic: "The Basics",
    level: "Beginner",
    lesson: "Variables give names to values. Use int for whole numbers, double for decimal numbers, bool for true or false, and string for text. C++ statements usually end with a semicolon.",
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
    level: "Beginner",
    lesson: "Operators work on values: arithmetic operators calculate, comparison operators produce true or false, and && combines two conditions that must both be true.",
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
    level: "Intermediate",
    lesson: "An if statement runs a block when its condition is true. Use else for the alternative path and comparison operators such as == or <= to form conditions.",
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
    level: "Intermediate",
    lesson: "Loops repeat work. A for loop is useful when you know the count; a while loop repeats as long as its condition stays true. Make sure the condition eventually changes.",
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
    level: "Intermediate",
    lesson: "Functions package reusable work. Parameters provide input, a return type describes the result, and void means the function returns no value.",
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
  },
  {
    title: "Arrays & Vectors",
    topic: "Collections",
    level: "Advanced",
    lesson: "An array stores a fixed-size sequence of one type. std::vector is a resizable sequence; use its size() and indexed access carefully because indexes start at zero.",
    questions: [
      {
        title: "What is the index of the first array element?",
        code: ["int scores[3] = {8, 9, 10};", "int first = scores[__BLANK__];"],
        answers: ["0", "1", "2", "3"],
        correct: 0
      },
      {
        title: "Which method reports how many items are in a vector?",
        code: ["std::vector<int> items = {1, 2, 3};", "items.__BLANK__();"],
        answers: ["length", "size", "count", "capacityOf"],
        correct: 1
      },
      {
        title: "Which header provides std::vector?",
        code: ["__BLANK__", "std::vector<int> levels;"],
        answers: ["#include <vector>", "#include <array>", "#include <list>", "#include <iostream>"],
        correct: 0
      }
    ]
  },
  {
    title: "Pointers & References",
    topic: "Working with Memory",
    level: "Advanced",
    lesson: "A reference is another name for an existing object. A pointer stores an address: & obtains an address and * accesses the value at that address. Initialize pointers before using them.",
    questions: [
      {
        title: "Which operator gets a variable's address?",
        code: ["int score = 7;", "int* address = __BLANK__score;"],
        answers: ["*", "&", "->", "::"],
        correct: 1
      },
      {
        title: "What does dereferencing a pointer with * do?",
        code: ["int score = 7;", "int* p = &score;", "int copy = __BLANK__p;"],
        answers: ["Reads the value at its address", "Deletes the variable", "Gets its type", "Creates a reference"],
        correct: 0
      },
      {
        title: "Which declaration creates a reference to an int?",
        code: ["int score = 7;", "int__BLANK__ alias = score;"],
        answers: ["* ", "&", "&&&", "->"],
        correct: 1
      }
    ]
  },
  {
    title: "Classes & Objects",
    topic: "Object-Oriented C++",
    level: "Advanced",
    lesson: "A class defines a type by grouping data and functions. An object is an instance of that type. public members form the interface, while private members are only accessible through the class.",
    questions: [
      {
        title: "Which keyword begins a class definition?",
        code: ["__BLANK__ Player {", "public:", "    int score;", "};"],
        answers: ["object", "class", "structType", "define"],
        correct: 1
      },
      {
        title: "Which access label makes a member available to callers?",
        code: ["class Player {", "    __BLANK__:", "    int score;", "};"],
        answers: ["open", "public", "visible", "export"],
        correct: 1
      },
      {
        title: "How do you access a public member named score on object p?",
        code: ["Player p;", "int points = p__BLANK__score;"],
        answers: ["->", "::", ".", "*"],
        correct: 2
      }
    ]
  }
];

let chapterIndex = 0;
let questionIndex = 0;
let selectedAnswer = null;
let hintIndex = 0;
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
const hintButton = document.getElementById("hintButton");
const hintText = document.getElementById("hintText");

function renderChapterPath() {
  chapterPath.innerHTML = '<div class="path-line"></div>' + chapters.map((chapter, index) => {
    const isComplete = index < highestUnlockedChapter;
    const isCurrent = index === chapterIndex;
    const isLocked = index > highestUnlockedChapter;
    const stateClass = isComplete ? "done" : isCurrent ? "current" : isLocked ? "locked" : "available";
    const marker = isComplete ? "✓" : index + 1;
    const disabled = isLocked ? "disabled" : "";
    return `<button class="path-node ${stateClass}" type="button" data-chapter="${index}" aria-label="${isLocked ? "Locked chapter" : "Open chapter"} ${index + 1}: ${chapter.title}" ${disabled}><span>${marker}</span><div><b>${chapter.title}</b><small>${chapter.level}</small></div></button>`;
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
  document.getElementById("chapterEyebrow").textContent = `Chapter ${chapterIndex + 1} · ${chapter.level} · ${chapter.topic}`;
  document.getElementById("chapterTitle").textContent = chapter.title;
  document.getElementById("lessonNote").textContent = chapter.lesson;
}

function renderQuestion() {
  const chapter = chapters[chapterIndex];
  const question = chapter.questions[questionIndex];
  selectedAnswer = null;
  hintIndex = 0;
  answered = false;
  chapterCompleted = false;
  updateProgress();
  renderChapterPath();

  questionTitle.textContent = question.title;
  questionNumber.textContent = `Question ${questionIndex + 1} of ${chapter.questions.length}`;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  hintText.textContent = "";
  hintText.hidden = true;
  hintButton.hidden = false;
  hintButton.textContent = "💡 Show a hint";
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
  hintButton.hidden = true;
  hintText.hidden = true;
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
      feedbackEl.textContent = `Correct! You earned 20 XP. ${chapter.lesson}`;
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
      feedbackEl.textContent = `Not quite. The answer is ${question.answers[question.correct]}. ${chapter.lesson}`;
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

hintButton.addEventListener("click", () => {
  if (hintText.hidden) {
    hintText.hidden = false;
  }
  const chapter = chapters[chapterIndex];
  const question = chapter.questions[questionIndex];
  const answer = question.answers[question.correct];
  const hints = [
    `Lesson reminder: ${chapter.lesson}`,
    `The correct choice starts with "${answer[0]}" and contains ${answer.length} character${answer.length === 1 ? "" : "s"}.`,
    `Answer: ${answer}. ${chapter.lesson}`
  ];

  if (hintIndex < hints.length) {
    hintText.textContent = hints[hintIndex];
    hintIndex += 1;
    hintButton.textContent = hintIndex < hints.length ? `💡 Show hint ${hintIndex + 1}` : "Hide hints";
  } else {
    hintText.hidden = true;
    hintIndex = 0;
    hintButton.textContent = "💡 Show a hint";
  }
});

const codeEditor = document.getElementById("codeEditor");
const highlightCode = document.getElementById("highlightCode");
const syntaxLayer = highlightCode.parentElement;
const autocompleteMenu = document.getElementById("autocompleteMenu");
const runButton = document.getElementById("runButton");
const runOutput = document.getElementById("runOutput");
const compilerStatus = document.getElementById("compilerStatus");
const editorStatus = document.getElementById("editorStatus");
const completions = [
  { match: "int", insert: "int", kind: "type" },
  { match: "double", insert: "double", kind: "type" },
  { match: "string", insert: "string", kind: "type" },
  { match: "bool", insert: "bool", kind: "type" },
  { match: "if", insert: "if () {\n  \n}", kind: "snippet" },
  { match: "else", insert: "else {\n  \n}", kind: "snippet" },
  { match: "for", insert: "for (int i = 0; i < count; ++i) {\n  \n}", kind: "snippet" },
  { match: "while", insert: "while () {\n  \n}", kind: "snippet" },
  { match: "return", insert: "return ", kind: "keyword" },
  { match: "cout", insert: "std::cout", kind: "stream" },
  { match: "cin", insert: "std::cin", kind: "stream" },
  { match: "endl", insert: "std::endl", kind: "stream" },
  { match: "vector", insert: "std::vector", kind: "container" },
  { match: "class", insert: "class", kind: "keyword" },
  { match: "public", insert: "public:", kind: "keyword" },
  { match: "void", insert: "void", kind: "type" },
  { match: "main", insert: "int main() {\n  \n  return 0;\n}", kind: "snippet" }
];
let visibleCompletions = [];
let activeCompletion = 0;
let compilerWorker = null;
let runTimer = null;
let runPending = false;

const starterCode = [
  "#include <iostream>",
  "",
  "int main() {",
  "  std::cout << \"Hello, C++!\" << std::endl;",
  "  return 0;",
  "}"
].join("\n");
codeEditor.value = starterCode;

function renderSyntaxHighlight() {
  const tokenPattern = /(^[ \t]*#\s*[A-Za-z_]\w*[^\n]*|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:alignas|auto|break|case|catch|char|class|const|continue|default|delete|do|double|else|enum|false|float|for|if|int|long|namespace|new|nullptr|private|protected|public|return|short|signed|sizeof|static|struct|switch|template|this|throw|true|try|typedef|typename|union|unsigned|using|virtual|void|volatile|while|bool|constexpr|include)\b|\b\d+(?:\.\d+)?\b)/gm;
  const typeNames = new Set(["bool", "char", "double", "float", "int", "long", "short", "void"]);
  let html = "";
  let position = 0;

  for (const match of codeEditor.value.matchAll(tokenPattern)) {
    html += escapeHTML(codeEditor.value.slice(position, match.index));
    const token = match[0];
    let tokenClass = "syntax-keyword";
    if (/^\s*#/.test(token)) tokenClass = "syntax-preprocessor";
    else if (/^["']/.test(token)) tokenClass = "syntax-string";
    else if (/^(\/\/|\/\*)/.test(token)) tokenClass = "syntax-comment";
    else if (/^\d/.test(token)) tokenClass = "syntax-number";
    else if (typeNames.has(token)) tokenClass = "syntax-type";
    html += `<span class="${tokenClass}">${escapeHTML(token)}</span>`;
    position = match.index + token.length;
  }

  html += escapeHTML(codeEditor.value.slice(position));
  highlightCode.innerHTML = html || " ";
  syncEditorScroll();
}

function syncEditorScroll() {
  syntaxLayer.scrollTop = codeEditor.scrollTop;
  syntaxLayer.scrollLeft = codeEditor.scrollLeft;
}

function currentCompletionFragment() {
  const beforeCaret = codeEditor.value.slice(0, codeEditor.selectionStart);
  const match = beforeCaret.match(/[A-Za-z_][A-Za-z_0-9]*$/);
  return {
    text: match ? match[0] : "",
    start: match ? codeEditor.selectionStart - match[0].length : codeEditor.selectionStart
  };
}

function renderCompletions(showAll) {
  const fragment = currentCompletionFragment();
  visibleCompletions = completions.filter(completion =>
    (showAll && !fragment.text) || completion.match.startsWith(fragment.text)
  ).slice(0, 7);
  activeCompletion = 0;

  if (!visibleCompletions.length) {
    autocompleteMenu.hidden = true;
    return;
  }

  autocompleteMenu.innerHTML = visibleCompletions.map((completion, index) =>
    `<button class="completion-option${index === activeCompletion ? " active" : ""}" type="button" role="option" aria-selected="${index === activeCompletion}" data-index="${index}"><span>${escapeHTML(completion.insert.split("\n")[0])}</span><span class="completion-kind">${completion.kind}</span></button>`
  ).join("");
  autocompleteMenu.hidden = false;
  autocompleteMenu.querySelectorAll(".completion-option").forEach(option => {
    option.addEventListener("mousedown", event => event.preventDefault());
    option.addEventListener("click", () => acceptCompletion(Number(option.dataset.index)));
  });
}

function acceptCompletion(index) {
  const completion = visibleCompletions[index];
  if (!completion) return;
  const fragment = currentCompletionFragment();
  codeEditor.setRangeText(completion.insert, fragment.start, codeEditor.selectionStart, "end");
  autocompleteMenu.hidden = true;
  renderSyntaxHighlight();
  editorStatus.textContent = "C++ · Edited";
  codeEditor.focus();
}

function explainCompilerError(diagnostics) {
  if (/expected ['"]?;/.test(diagnostics) || /expected ';'/.test(diagnostics)) {
    return "A statement may be missing its ending semicolon.";
  }
  if (/use of undeclared identifier|undeclared identifier/.test(diagnostics)) {
    return "A name is being used before it is declared, or it may be misspelled.";
  }
  if (/expected expression/.test(diagnostics)) {
    return "The compiler expected a value here. Check the expression, operators, and nearby punctuation.";
  }
  if (/expected ['"]?}/.test(diagnostics)) {
    return "A closing brace is missing. Check that each opening { has a matching }.";
  }
  if (/no member named/.test(diagnostics)) {
    return "That member does not exist on this type. Check its spelling and the type's available members.";
  }
  if (/redefinition of/.test(diagnostics)) {
    return "This name was declared more than once in the same scope. Rename it or remove the duplicate declaration.";
  }
  if (/no matching function/.test(diagnostics)) {
    return "The function call does not match an available signature. Check its argument count and types.";
  }
  return "Read the compiler location and message above, then check the indicated line and nearby syntax.";
}

function setRunStatus(message, state) {
  compilerStatus.textContent = message;
  runOutput.className = `run-output${state ? ` ${state}` : ""}`;
}

function finishRun() {
  if (runTimer !== null) {
    clearTimeout(runTimer);
    runTimer = null;
  }
  runPending = false;
  runButton.disabled = false;
  runButton.textContent = "▶ Run code";
}

function stopRun(message) {
  if (compilerWorker) {
    compilerWorker.terminate();
    compilerWorker = null;
  }
  finishRun();
  setRunStatus("Execution stopped", "error");
  runOutput.textContent = message;
}

function startRun() {
  if (runPending) {
    stopRun("Stopped. Start another run when you are ready.");
    return;
  }

  if (codeEditor.value.length > 50000) {
    setRunStatus("Source is too large", "error");
    runOutput.textContent = "Keep the program under 50,000 characters for this browser runner.";
    return;
  }

  try {
    if (!compilerWorker) {
      compilerWorker = new Worker(new URL("compiler-worker.js", document.baseURI));
      compilerWorker.onmessage = handleCompilerMessage;
      compilerWorker.onerror = event => {
        stopRun(`The compiler worker failed: ${event.message || "unknown worker error"}`);
      };
    }

    runPending = true;
    runButton.disabled = false;
    runButton.textContent = "■ Stop";
    editorStatus.textContent = "C++ · Compiling…";
    setRunStatus("Starting browser compiler…", "");
    runOutput.textContent = "Compiler and program are running in an isolated WebAssembly worker.";
    runTimer = setTimeout(() => {
      stopRun("Compiler startup took too long. Check your connection, then try again.");
    }, 120000);
    compilerWorker.postMessage({
      source: codeEditor.value,
      input: document.getElementById("stdinInput").value,
      standard: document.getElementById("cppStandard").value
    });
  } catch (error) {
    stopRun(`Could not start the browser compiler: ${error.message}`);
  }
}

function handleCompilerMessage(event) {
  const result = event.data;
  if (result.type === "status") {
    setRunStatus(result.message, "");
    if (runTimer !== null) {
      clearTimeout(runTimer);
      runTimer = setTimeout(() => {
        stopRun("Compiler startup took too long. Check your connection, then try again.");
      }, 120000);
    }
    return;
  }

  if (result.type === "executing") {
    setRunStatus(result.message, "");
    if (runTimer !== null) clearTimeout(runTimer);
    runTimer = setTimeout(() => {
      stopRun("Execution exceeded the 20-second limit and was stopped.");
    }, 20000);
    return;
  }

  if (result.type === "failure") {
    finishRun();
    editorStatus.textContent = "C++ · Compiler unavailable";
    setRunStatus("Compiler could not start", "error");
    runOutput.textContent = `${result.message}\n\nCheck that this page is served over HTTP or HTTPS and that the compiler CDN is reachable.`;
    return;
  }

  if (result.type !== "result") return;
  finishRun();
  const diagnostics = (result.errors || []).join("\n");
  const failed = Boolean(diagnostics) || result.exitCode !== 0;

  if (failed) {
    const detail = diagnostics || result.stderr || `Program exited with code ${result.exitCode}.`;
    const explanation = explainCompilerError(detail);
    setRunStatus("Compiler found a problem", "error");
    editorStatus.textContent = "C++ · Needs attention";
    runOutput.textContent = `${detail}\n\nWhat this means: ${explanation}`;
    return;
  }

  setRunStatus(`Finished · ${result.compileMs} ms compile`, "success");
  editorStatus.textContent = `C++ · Ran in ${result.runMs} ms`;
  runOutput.textContent = result.output || "(Program finished with no output.)";
  runOutput.classList.add("success");
}

codeEditor.addEventListener("input", () => {
  renderSyntaxHighlight();
  editorStatus.textContent = "C++ · Edited";
  autocompleteMenu.hidden = true;
  renderCompletions(false);
});

codeEditor.addEventListener("scroll", syncEditorScroll);

codeEditor.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.code === "Space") {
    event.preventDefault();
    renderCompletions(true);
    return;
  }

  if (!autocompleteMenu.hidden && visibleCompletions.length) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      activeCompletion = (activeCompletion + (event.key === "ArrowDown" ? 1 : -1) + visibleCompletions.length) % visibleCompletions.length;
      autocompleteMenu.querySelectorAll(".completion-option").forEach((option, index) => {
        option.classList.toggle("active", index === activeCompletion);
        option.setAttribute("aria-selected", String(index === activeCompletion));
      });
      return;
    }
    if (event.key === "Enter" || event.key === "Tab") {
      event.preventDefault();
      acceptCompletion(activeCompletion);
      return;
    }
    if (event.key === "Escape") {
      autocompleteMenu.hidden = true;
      return;
    }
  }

  if (event.key === "Tab") {
    event.preventDefault();
    const selectionStart = codeEditor.selectionStart;
    const selectionEnd = codeEditor.selectionEnd;
    codeEditor.setRangeText("  ", selectionStart, selectionEnd, "end");
    codeEditor.dispatchEvent(new Event("input", { bubbles: true }));
  } else if (event.ctrlKey && event.key === "Enter") {
    event.preventDefault();
    startRun();
  }
});

runButton.addEventListener("click", startRun);
renderSyntaxHighlight();

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");
    const view = item.dataset.view;
    document.getElementById("gameView").hidden = view !== "learn";
    document.getElementById("arenaView").hidden = view !== "arena";
    document.getElementById("practiceView").hidden = view !== "practice";
    document.getElementById("leaderboardView").hidden = view !== "leaderboard";
  });
});

document.getElementById("soundButton").addEventListener("click", event => {
  event.currentTarget.classList.toggle("muted");
});

renderQuestion();
