const DEFAULT_GRID_SIZE = 16;

const grid = document.querySelector("#grid");

// The grid is a column of rows, and each row is a line of squares.
// Every row and every square takes an equal share of the space with flex: 1,
// so the pad stays the same size no matter how many squares go in.
function createGrid(size) {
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
