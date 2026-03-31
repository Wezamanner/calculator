//The logic that work the calculation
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
//three variables that saves the are declared here
let number1=0,number2=0,operator;
//selecting of the objects
const btn =document.querySelectorAll(`.number`);
const display = document.querySelector(`.displayer`);
const eqlSign = document.querySelector(`.equal-sign`);
//looping through the btns to save the numberst inputed 
btn.forEach((btn)=>{
    btn.addEventListener(`click`, (event)=>{
        
     const val=Number(event.target.textContent);
        if(!operator){
        number1=val;
        }
       else{
number2=val
       }
        display.textContent=val;
        console.log(number1,number2)
    })
})
//looping to save the operator selected
const btnOperator = document.querySelectorAll(`.operator`);
btnOperator.forEach((btn)=>{
    btn.addEventListener(`click`,(event)=>{
     operator =event.target.textContent ;
     console.log(operator);
    })
})
 //to listen to the event of clicking of the = sign to call the operat function
  eqlSign.addEventListener(`click`,()=>{
        display.textContent=operat(number1,number2,operator);
  })
        
// the function that calls all calculation working functions
function operat(number1,number2,operator){
    
if(operator ==`+`) return add(number1,number2);
if(operator==`-`) return subtract(number1,number2);
if(operator == `X`)return  multiply(number1,number2);
if(operator==`/`) return divide(number1,number2);
        }

