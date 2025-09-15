/* ---------- Part 2: JavaScript Functions ---------- */

// Example of global variable
let globalCount = 0;

// Function with parameters + return value
function addNumbers(a, b) {
  let result = a + b; // local variable
  return result;
}

// Function that shows scope + uses addNumbers
function showCalculation() {
  globalCount++; // update global variable
  let localSum = addNumbers(globalCount, 5);
  document.getElementById("function-output").textContent =
    `Run #${globalCount}: Sum = ${localSum}`;
}

/* ---------- Part 3: Combining CSS + JS ---------- */

// Reusable function to toggle animation on box
function toggleAnimation(elementId) {
  let box = document.getElementById(elementId);
  box.classList.toggle("animate");
}

// Attach event listener to button
document.getElementById("animate-btn").addEventListener("click", function () {
  toggleAnimation("animated-box");
});
