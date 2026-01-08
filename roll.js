const btn=document.getElementById("mybutton");
const label1=document.getElementById("label1")
const label2=document.getElementById("label2")
const label3=document.getElementById("label3")
const min=1;
const max=6;
let randnum1;
let randnum2;
let randnum3;
btn.onclick=function(){
    randnum1=Math.floor(Math.random()*max)+min;
    randnum2=Math.floor(Math.random()*max)+min;
    randnum3=Math.floor(Math.random()*max)+min;
    label1.textContent=randnum1;
    label2.textContent=randnum2;
    label3.textContent=randnum3;
}