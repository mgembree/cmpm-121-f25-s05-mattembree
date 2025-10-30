// CMPM 121 Counter Application - Refactoring Complete

let counterValue = 0;

// Color constants as simple variables
const EVEN_COLOR = "lightblue";
const ODD_COLOR = "pink";
const APP_TITLE = "CMPM 121 Project";

function createCounterHTML(): void {
  document.body.innerHTML = `
    <h1>${APP_TITLE}</h1>
    <p>Counter: <span id="counter-display">0</span></p>
    <button id="increment-button">Click Me!</button>
    <button id="decrement-button">Decrement</button>
    <button id="reset-button">Reset</button>
  `;
}

function updateCounterDisplay(): void {
  const counterElement = document.getElementById("counter-display");
  if (counterElement) {
    counterElement.textContent = counterValue.toString();
  }

  document.title = `Clicked ${counterValue}`;

  const isOdd = counterValue % 2 === 1;
  document.body.style.backgroundColor = isOdd ? ODD_COLOR : EVEN_COLOR;
}

function incrementCounter(): void {
  counterValue++;
  updateCounterDisplay();
}

function decrementCounter(): void {
  counterValue--;
  updateCounterDisplay();
}

function resetCounter(): void {
  counterValue = 0;
  updateCounterDisplay();
}

function attachEventListeners(): void {
  document.getElementById("increment-button")?.addEventListener(
    "click",
    incrementCounter,
  );
  document.getElementById("decrement-button")?.addEventListener(
    "click",
    decrementCounter,
  );
  document.getElementById("reset-button")?.addEventListener(
    "click",
    resetCounter,
  );
}

function initializeCounter(): void {
  createCounterHTML();
  attachEventListeners();
  updateCounterDisplay();
}

// Start the application
initializeCounter();
