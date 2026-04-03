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
let number1="",number2="",operator="+",result;
//selecting of the objects
const btn =document.querySelectorAll(`.number`);
const display = document.querySelector(`.displayer`);
const eqlSign = document.querySelector(`.equal-sign`);
const clear = document.querySelector(`.clear`);
//looping through the btns to save the numberst inputed 
btn.forEach((btn)=>{
    btn.addEventListener(`click`, (event)=>{
     const val=event.target.textContent;
        if(!operator){
        number1+=val;
display.textContent=number1;
        }
       else{
       
number2+=val
display.textContent=number2;
       }
        
        console.log(number1,number2)
    })
})
//looping to save the operator selected
const btnOperator = document.querySelectorAll(`.operator`);
btnOperator.forEach((btn)=>{
    btn.addEventListener(`click`,function accept(event){
     operator =event.target.textContent ;
      result =operat(Number(number1),Number(number2),operator);
        display.textContent=result;
    
    })
})
 //to listen to the event of clicking of the = sign to call the operat function
  eqlSign.addEventListener(`click`,()=>{
      result =operat(Number(number1),Number(number2),operator);
        display.textContent=result;
    })
    //   the clear button logic
    clear.addEventListener(`click`, ()=>{
        display.textContent="";
        number1="";
        number2="";
        operator="";
       
     })   
// the function that calls all calculation working functions
function operat(number1,number2,operator){
    
if(operator ==`+`){
     return add(number1,number2);
}
if(operator==`-`){
     return subtract(number1,number2);
}
if(operator == `X`){
    return  multiply(number1,number2);
}
if(operator==`/`){
     return divide(number1,number2);
}
      
        }