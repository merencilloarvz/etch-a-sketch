const container = document.querySelector("#container");
const button = document.querySelector("#resizeBtn");

function createGrid(size) {
  container.innerHTML = "";
  const squareSize = 960 / size;
  const totalSquares = size * size;

  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    square.dataset.opacity = 0;
    square.addEventListener("mouseover", () => {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);

      let opacity = Number(square.dataset.opacity);

      if (opacity < 1) {
        opacity += 0.1;
      }

      square.dataset.opacity = opacity;

      square.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${opacity})`;
    });
    container.appendChild(square);
  }
}

createGrid(16);

button.addEventListener("click", () => {
  let userInput = prompt("Enter the number of squares per side (max 100):");
  userInput = parseInt(userInput);

  if (userInput > 0 && userInput <= 100) {
    createGrid(userInput);
  } else {
    alert("Please enter a valid number between 1 and 100.");
  }
});
