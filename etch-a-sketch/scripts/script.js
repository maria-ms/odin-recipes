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


for (let i = 0; i < size * size; i++) {
  const square = document.createElement ("div");
  square.classList.add("square");

  square.addEventListener("mouseover", (event) => {
  event.target.style.backgroundColor = "#333333"


} );
   sketchPad.appendChild(square);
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








