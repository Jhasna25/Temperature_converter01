const textBox = document.getElementById("text-box");
const toFahrenheit = document.getElementById("to-fahrenheit");
const toCelsius = document.getElementById("to-celsius");
const result = document.getElementById("result");

let temp;

function convert() {
 if (toFahrenheit.checked) {
    temp = Number(textBox.value);
    temp = temp * 9/5 + 32;
    result.textContent = (temp + "°F");
 } else if (toCelsius.checked) {
    temp = Number(textBox.value);
    temp = (temp - 32) * 5/9;
    result.textContent = (temp + "°C");
 } else {
    result.textContent = "Select Unit";
 }
}