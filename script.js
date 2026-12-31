let count = 0;

const countElement = document.getElementById("count");
const stepSelect = document.getElementById("step");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const resetButton = document.getElementById("reset");

function render() {
  countElement.textContent = count;
}

function getStep() {
  return Number(stepSelect.value);
}

incrementButton.addEventListener("click", () => {
  count += getStep();
  render();
});

decrementButton.addEventListener("click", () => {
  count -= getStep();
  render();
});

resetButton.addEventListener("click", () => {
  count = 0;
  render();
});

render();
