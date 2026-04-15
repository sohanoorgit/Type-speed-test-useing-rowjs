const quotes = [
  "The only way to do great work is to love what you do.",
  "Success is not the key to happiness. Happiness is the key to success.",
  "Don't watch the clock; do what it does. Keep going.",
  "Believe you can and you're halfway there.",
  "The best way to predict the future is to create it."
];

const quoteDisplay = document.getElementById("quoteDisplay");
const inputElement = document.getElementById("quoteInput");
const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const startButton = document.getElementById("start");

let timer = null;
let time = 0;
let currentQuote = "";
let started = false;
let mistakes = 0;

// Get random quote
function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

// Render quote with spans
function renderQuote(quote) {
  quoteDisplay.innerHTML = "";
  quote.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    quoteDisplay.appendChild(span);
  });
}

// Start test
function startTest() {
  currentQuote = getRandomQuote();
  renderQuote(currentQuote);

  inputElement.value = "";
  inputElement.disabled = false;
  inputElement.focus();

  time = 0;
  mistakes = 0;

  timeElement.textContent = 0;
  wpmElement.textContent = 0;

  started = false;
  clearInterval(timer);
}

// Typing event
inputElement.addEventListener("input", () => {
  const input = inputElement.value;

  if (!started) {
    started = true;
    timer = setInterval(() => {
      time++;
      timeElement.textContent = time;
      updateStats(inputElement.value);
    }, 1000);
  }

  const quoteChars = quoteDisplay.querySelectorAll("span");

  let correct = true;
  mistakes = 0;

  quoteChars.forEach((charSpan, index) => {
    const typedChar = input[index];

    if (typedChar == null) {
      charSpan.classList.remove("correct", "incorrect");
      correct = false;
    } 
    else if (typedChar === charSpan.innerText) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("incorrect");
    } 
    else {
      charSpan.classList.add("incorrect");
      charSpan.classList.remove("correct");
      mistakes++;
      correct = false;
    }
  });

  updateStats(input);

  // Finish condition
  if (input === currentQuote) {
    clearInterval(timer);
    inputElement.disabled = true;
  }
});

// Update WPM
function updateStats(input) {
  const typedChars = input.length;
  const correctChars = typedChars - mistakes;

  const words = correctChars / 5;
  const minutes = time / 60;

  const wpm = minutes > 0 ? Math.round(words / minutes) : 0;
  wpmElement.textContent = wpm;
}

// Start button


startButton.addEventListener("click", startTest);