const DEFAULT_GRID_SIZE = 16;
const MAX_GRID_SIZE = 100;

const grid = document.querySelector("#grid");
const newGridButton = document.querySelector("#new-grid");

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
  event.target.classList.add("inked");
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
  createGrid(size);
});
