


/*-------------------------------- Variables --------------------------------*/
let currentInput = "";
let previusInput= "";
let operator = "";
let error = false;
/*------------------------ Cached Element References ------------------------*/
const calculator = document.querySelector('#calculator');
const display=document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/

calculator.addEventListener("click", (event)=>{
    const target = event.target;

    if (!target.classList.contains("button")) {
        return;   
    }

    const value= target.innerText;

    if (target.classList.contains("number")) {
        handleNumber(value);
    } else if (target.classList.contains("operator")) {
        handleOperator(value);
    } else if (target.classList.contains("equals")) {
        calculate();
    }
    updateDisplay();
})



/*-------------------------------- Functions --------------------------------*/
const handleNumber=(num)=>{
    if (error){
        currentInput = num;
        error=false;
        return;
    }
    if(currentInput === "0"){
        currentInput =num;
    }else{
        currentInput+=num;
    }
}

const handleOperator = (op)=>{
    if(op==='C'){
        clearCalculator();
        return;
    }

    if (error) {
        return;
    }
    
    if(currentInput === "" && previusInput !==""){
        operator=op;
        return;
    }
    if (currentInput==="") {
        return;
    }

    if (previusInput !== "" && operator !==""){
        calculate();
        if(error){
            return;
        }
    }
    operator=op;
    previusInput=currentInput;
    currentInput ="";
}
const calculate= ()=>{
    if (previusInput === "" || currentInput==="" || operator==="" ){
        return;
    }

    const prev = Number(previusInput);
    const curr = Number(currentInput);
    let result;

    switch (operator) {
        case "+":
            result=prev+curr;
            break;
        case "-":
            result=prev-curr;
            break;
        case "*":
            result=prev*curr;
            break;
        case "/":
            if (curr===0) {
                currentInput="Error";
                error=true;
                previusInput="";
                operator="";
                return;
            }else{
                result=prev/curr;
                break;
            }
    
        default:
            return;
    }
currentInput=result.toString();
    previusInput="";
    operator=""
}

const clearCalculator=()=>{
    currentInput="";
    previusInput="";
    operator="";
    error=false;
}
const updateDisplay=()=>{
   if (previusInput !== "" && operator !=="") {
      display.innerHTML = previusInput + " " + operator + " " + currentInput;
   }else{
    display.innerHTML=currentInput||previusInput||"0"
   }
}