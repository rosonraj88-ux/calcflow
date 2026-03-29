// Get input elements
let num2El = document.getElementById("num2-el");
let num3El = document.getElementById("num3-el");
let sumEl = document.getElementById("sum-el");

function add() {
    let num2 = parseFloat(num2El.value) || 0;  // Get user input
    let num3 = parseFloat(num3El.value) || 0;
    let sum = num2 + num3;
    sumEl.textContent = "SUM: " + sum; 
}

function subtract() {
    let num2 = parseFloat(num2El.value) || 0;
    let num3 = parseFloat(num3El.value) || 0;
    let sum = num2 - num3;
    sumEl.textContent = "SUM: " + sum; 
}

function divide() {
    let num2 = parseFloat(num2El.value) || 0;
    let num3 = parseFloat(num3El.value) || 1;  // Avoid divide by 0
    let sum = num2 / num3;
    sumEl.textContent = "SUM: " + sum.toFixed(2); 
}

function multiply() {
    let num2 = parseFloat(num2El.value) || 0;
    let num3 = parseFloat(num3El.value) || 0;
    let sum = num2 * num3;
    sumEl.textContent = "SUM: " + sum; 
}