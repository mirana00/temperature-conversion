
const textBox = document.getElementById("textBox");
const toFarenheit = document.getElementById("toFarenheit");
const toCelcius = document.getElementById("toCelcius");
const result = document.getElementById("result");
let temp;
// const submitBtn = document.getElementById("submitBtn");





function convert(){
    if(toFarenheit.checked){
    temp = textBox.value;
    temp  = temp * 9 / 5 + 32;
    result.textContent = temp.toFixed(1) + " degree Farenheit";
    }
    else if(toCelcius.checked){
    temp = textBox.value;
    temp  = (temp - 32) * (5 / 9);
    result.textContent = temp.toFixed(1) + " degree Celcius";
    }
    else{
        result.textContent = "Select a unit."
    }
}