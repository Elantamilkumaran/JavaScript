const choices=['rock','paper','scissor'];
const playdisplay=document.getElementById("playdisplay");
const comdisplay=document.getElementById("comdisplay");
const resultdisplay=document.getElementById("resultdisplay");
const playscore=document.getElementById("playscore");
const comscore=document.getElementById("comscore");
let pcount=0;
let ccount=0;
function playgame(pc){
    let cc=choices[Math.floor(Math.random()*3)];
    let result="";
    if (cc===pc){
        result="IT'S A TIE!";
    }
    else{
    switch(pc){
        case "rock":
            result=(cc=="scissor")?"YOU WON!":"YOU LOSE!";
            break;
        case "paper":
            result=(cc=="rock")?"YOU WON!":"YOU LOSE!";
            break;
        case "scissor":
            result=(cc=="paper")?"YOU WON!":"YOU LOSE!";
            break;
    }
    }
    playdisplay.textContent=`Player:${pc}`;
    comdisplay.textContent=`Computer:${cc}`;
    resultdisplay.textContent=result;
    resultdisplay.classList.remove("greentext","redtext","bluetext");
    switch(result){
        case "YOU WON!":
            resultdisplay.classList.add("greentext");
            pcount++;
            playscore.textContent=pcount;
            break;
        case "YOU LOSE!":
            resultdisplay.classList.add("redtext");
            ccount++;
            comscore.textContent=ccount;
            break;
        case "IT'S A TIE!":
            resultdisplay.classList.add("bluetext");
            break;
    }

}