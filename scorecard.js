const runs=document.getElementById("runs");
const run1btn=document.getElementById("run1btn");
const run2btn=document.getElementById("run2btn");
const run4btn=document.getElementById("run4btn");
const run6btn=document.getElementById("run6btn");
const rundbtn=document.getElementById("run-1btn");
const wicket=document.getElementById("wicket");
const over1btn=document.getElementById("over1btn");
const overdbtn=document.getElementById("overdbtn");
const resetbtn=document.getElementById("resetbtn");
let totalruns=0;
let totalwickets=0;
run1btn.onclick=function(){
    totalruns+=1;
    runs.textContent=totalruns;
}
run2btn.onclick=function(){
    totalruns+=2;
    runs.textContent=totalruns;
}
run4btn.onclick=function(){
    totalruns+=4;
    runs.textContent=totalruns;
}
run6btn.onclick=function(){
    totalruns+=6;
    runs.textContent=totalruns;
}
rundbtn.onclick=function(){
    totalruns-=1;
    runs.textContent=totalruns;
}
over1btn.onclick=function(){
    totalwickets+=1;
    wicket.textContent=totalwickets;
}
overdbtn.onclick=function(){
    totalwickets-=1;
    wicket.textContent=totalwickets;
}
resetbtn.onclick=function(){
    totalwickets=0;
    totalruns=0;
    wicket.textContent=totalwickets;
    runs.textContent=totalruns;
}
