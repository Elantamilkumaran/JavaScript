//let n="elan";
//let age=18;
//let isstudent=true;
//document.getElementById("h1").textContent=(`Your name is ${n}`) ;
//document.getElementById("h2").textContent=(`Your age is ${age}`) ;
//document.getElementById("h3").textContent=(`Enrollment: ${isstudent}`) ;
//-------------------------------------------------------------------------------
/*arithmatics operator
  operators are same as python(+,-,*,%,/,**)
  also there is an assingment operation(+=,-=,*=,%=,/=,**=)
  it also has increament and decreament operator (age++,age--)
*/
//-------------------------------------------------------------------------------
/* precedence of operator
1.parenthesis()
2.exponents**
3.multiplication & division & modulo
4.addition % subtraction
*/
//-------------------------------------------------------------------------------
/* two ways to accept input from user
1.windowsprompt
2.proffesional way
1)
let username=window.prompt("type your username");
console.log(username); 
2)
let username;
document.getElementById("mysubmit").onclick=function(){
    username=document.getElementById("text").value;
    document.getElementById("h").textContent=`hello ${username}`;
}
*/
//-------------------------------------------------------------------------------
/* type conversion 
input got from the user will be of default data type string
let age= window.prompt("type age:");
console.log(age+1);

let x;
let y;
let z;
x=Number(x);
y=String(y);
z=Boolean(z);
console.log(x, typeof x);
console.log(y, typeof y);
console.log(z, typeof z);
*/
//-------------------------------------------------------------------------------
/*const PI=3.14159;
let radius;
let circumference;
document.getElementById("mysubmit").onclick=function(){
    radius=document.getElementById("text").value;
    circumference=2*PI*radius;
    document.getElementById("ans").textContent=`Circumference=${circumference}`;
}
*/
//-------------------------------------------------------------------------------
//math functions
//console.log(Math.PI); 
//console.log(Math.E);
//let x=3.99;
//-------------------------------------------------------------------------------
//random number generator
/*let random=Math.random();
console.log(random); */
//generates random number between 0 to 1
/*let random=Math.floor(Math.random()*100)+1;
console.log(random);*/
//generates random number between 1 to 100
/*const min=98;
const max=100;
let random=Math.floor(Math.random()*(max-min))+min;
console.log(random);*/
//generates random number between 50 to 100
//-------------------------------------------------------------------------------
//ternary operator
/*let age=18;
let message=age?"hi":"bye";
console.log(message);*/
/*let purchaseam =999;
let am=(purchaseam>=1000)?(1000-(1000*(10/1000))):purchaseam;
console.log(am);*/
//-------------------------------------------------------------------------------
//string methods refer browser
//    non method chaining
//    method chaining
//-------------------------------------------------------------------------------
//assingment operator
/*
    = ->equal to
    == ->commparison operator
    === ->strictly equal to this also checks for datatype
    != ->not equal to
    !== ->strictly not equal to this also checks for data type
*/
//-------------------------------------------------------------------------------
