function add(number1,number2){
    return number1 + number2;
}
function subtract(number1,number2){
    return number1-number2;
}
function multiply(number1,number2){
    return number1 * number2;
}
function divide(number1,number2){
    if(number2==0){
        return "SYNTAX ERROR";
    }
    else{
        return number1/number2;
    }
}
let number1,operater,number2;

function operate(number1,operater,number2){
   
   if(operater==`+`) add(number1,number2);
   if(operater==`-`) subtract(number1,number2);
   if(operater==`x`) multiply(number1,number2);
   if(operater==`/`) divide(number1,number2);
}
const numbers = document.querySelectorAll(".number");

console.log(operate(2));