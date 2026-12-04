# Etch-a-Sketch

The Odin Project, Foundations, [Etch-a-Sketch](https://www.theodinproject.com/lessons/foundations-etch-a-sketch) project.

![The Etch-a-Sketch page with its drawing grid](docs/screenshot.jpg)

A sketch pad in the browser. Move the mouse over the grid to draw.

Live: [gtdae.github.io/etch-a-sketch](https://gtdae.github.io/etch-a-sketch/)

## Controls

- **New grid** asks how many squares per side, from 1 to 100. The pad stays the same size and the squares shrink or grow to fit.
- **Clear** wipes the pad and keeps the current grid size.
- **Ink** draws in one dark colour.
- **Rainbow** gives a square a new random colour every time the mouse passes over it.
- **Shade** darkens a square by 10% per pass. Ten passes make it solid black.

## How it was built

- The grid is created in JavaScript. The HTML only holds an empty container.
- Layout is flexbox only, no CSS Grid. The pad is a column of rows and every square has `flex: 1`, so the squares always share the space equally and can never wrap onto a new line.
- One `mouseover` listener sits on the pad instead of one on every square. The event bubbles up and `event.target` says which square the mouse entered. A 100 by 100 pad would otherwise need 10 000 listeners.
- Shade mode counts whole steps from 1 to 10 and stores the count on the square as a data attribute. Adding 0.1 ten times in JavaScript gives 0.9999999999999999, so the count is divided once instead.
