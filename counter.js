const increase=document.getElementById("increasebtn");
const decrease=document.getElementById("decreasebtn");
const reset=document.getElementById("resetbtn");
const label=document.getElementById("t");
let count=0;
increase.onclick=function(){
    count++;
    label.textContent=count;
}
decrease.onclick=function(){
    count--;
    label.textContent=count;
}
reset.onclick=function(){
    count=0;
    label.textContent=count;
}