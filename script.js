const DEFAULT_GRID_SIZE = 16;
const MAX_GRID_SIZE = 100;

const grid = document.querySelector("#grid");
const newGridButton = document.querySelector("#new-grid");
const clearButton = document.querySelector("#clear");
const modeButtons = document.querySelectorAll("[data-mode]");

const INK_COLOR = "#1d232d";
const MAX_COLOR_VALUE = 255;
const SHADE_STEPS = 10;
let currentMode = "ink";
let currentGridSize = DEFAULT_GRID_SIZE;

// The grid is a column of rows, and each row is a line of squares.
// Every row and every square takes an equal share of the space with flex: 1,
// so the pad stays the same size no matter how many squares go in.
function createGrid(size) {
  // Remove the old grid first, otherwise the new rows stack underneath it.
  grid.replaceChildren();

  for (let rowNumber = 0; rowNumber < size; rowNumber++) {
    const row = document.createElement("div");
    row.classList.add("row");

    for (let columnNumber = 0; columnNumber < size; columnNumber++) {
      const square = document.createElement("div");
      square.classList.add("square");
      row.appendChild(square);
    }

    grid.appendChild(row);
  }
}

createGrid(DEFAULT_GRID_SIZE);

// One listener on the grid instead of one per square.
// mouseover bubbles up from the square the mouse entered, and event.target says which one it was.
grid.addEventListener("mouseover", (event) => {
  if (!event.target.classList.contains("square")) return;
  paintSquare(event.target);
});

// Each colour channel is a whole number from 0 to 255.
function getRandomColor() {
  const red = Math.floor(Math.random() * (MAX_COLOR_VALUE + 1));
  const green = Math.floor(Math.random() * (MAX_COLOR_VALUE + 1));
  const blue = Math.floor(Math.random() * (MAX_COLOR_VALUE + 1));
  return `rgb(${red}, ${green}, ${blue})`;
}

function paintSquare(square) {
  if (currentMode === "shade") {
    // Each pass adds one step out of ten, so the tenth pass lands on solid black.
    // The step count is stored on the square itself as a data attribute.
    // Counting whole steps avoids the rounding drift from adding 0.1 ten times.
    const currentStep = Number(square.dataset.shadeStep || 0);
    if (currentStep >= SHADE_STEPS) return;

    const nextStep = currentStep + 1;
    square.dataset.shadeStep = nextStep;
    square.style.backgroundColor = `rgba(0, 0, 0, ${nextStep / SHADE_STEPS})`;
    return;
  }

  // Ink and rainbow fill a square completely, so shade mode has nothing left to add to it.
  square.dataset.shadeStep = SHADE_STEPS;

  if (currentMode === "rainbow") {
    // A fresh random colour on every pass, so going over a square again changes it.
    square.style.backgroundColor = getRandomColor();
    return;
  }

  square.style.backgroundColor = INK_COLOR;
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentMode = button.dataset.mode;
    modeButtons.forEach((modeButton) => modeButton.classList.remove("active"));
    button.classList.add("active");
  });
});

// prompt() gives back a string, or null when the user cancels.
// Anything that is not a whole number from 1 to 100 is rejected and the current grid stays.
function askForGridSize() {
  const answer = prompt(`How many squares per side? Enter a whole number from 1 to ${MAX_GRID_SIZE}.`);
  if (answer === null) return null;

  const size = Number(answer);
  if (!Number.isInteger(size) || size < 1 || size > MAX_GRID_SIZE) {
    alert(`That does not work. It needs to be a whole number from 1 to ${MAX_GRID_SIZE}.`);
    return null;
  }
  return size;
}

newGridButton.addEventListener("click", () => {
  const size = askForGridSize();
  if (size === null) return;
  currentGridSize = size;
  createGrid(currentGridSize);
});

// Clearing is the same job as building a fresh grid at the size already in use.
clearButton.addEventListener("click", () => {
  createGrid(currentGridSize);
});
