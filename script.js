let count = 0;

const countElement = document.getElementById("count");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const resetButton = document.getElementById("reset");

function render() {
  countElement.textContent = count;
}

incrementButton.addEventListener("click", () => {
  count += 1;
  render();
});

decrementButton.addEventListener("click", () => {
  count -= 1;
  render();
});

resetButton.addEventListener("click", () => {
  count = 0;
  render();
});

render();
