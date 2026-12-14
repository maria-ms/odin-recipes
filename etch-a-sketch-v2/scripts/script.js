const sketchPad = document.getElementById('sketch-pad');
const form = document.getElementById("help-container");
const numberInput = document.getElementById("number-input");
const resetBtn = document.getElementById("reset-button");


numberInput.addEventListener("input", () => {
  console.log("Input changed", numberInput.value, numberInput.valueAsNumber);
});

numberInput.addEventListener("invalid", () => {
  console.log("Submission blocked", numberInput.validationMessage);
});

function buildGrid(size) {
  console.log("Building grid with size", size);
  console.log(sketchPad.children.length)
  sketchPad.replaceChildren();
  sketchPad.style.setProperty("--squares-per-side", size);

  const max = Math.max(1, 2 * (size - 1));

for (let i = 0; i < size * size; i++) {
  const square = document.createElement("div");
  square.classList.add("square");

  const row = Math.floor(i / size);
  const col = i % size;

  square.addEventListener("mouseover", () => {
    square.style.backgroundColor = calcColor(0, max, row + col);
  });

  sketchPad.appendChild(square);
}

function calcColor(min, max, val) {
  const minHue = 240;
  const maxHue = 0;
  const curPercent = (val - min) / (max - min);
  const hue = minHue + curPercent * (maxHue - minHue);
  return `hsl(${hue}, 100%, 50%)`;
}

  console.log("Grid built", {
    size,
    expected: size * size,
    actual: sketchPad.children.length,
  });

}

form.addEventListener("submit", (event) => {
  console.log("Submit fired", numberInput.value);
  event.preventDefault();
  buildGrid(numberInput.valueAsNumber);
});

resetBtn.addEventListener("click", () => {
  console.log("Reset fired");
  buildGrid(16);

});

buildGrid(16);
console.log(numberInput.valueAsNumber);








