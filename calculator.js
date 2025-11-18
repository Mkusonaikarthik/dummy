let a=parseFloat(prompt("Enter first number: "));
let b=parseFloat(prompt("Enter second number: "));
let operation=prompt("Enter operation (+, -, *, /): ");
let result; 
switch(operation){
    case '+':
        result=a+b; 
        break;
    case '-':
        result=a-b;
        break;
    case '*':
        result=a*b;
        break;
    case '/':
        if(b!==0){
            result=a/b;
        }else{
            result="Error: Division by zero";
        }   }