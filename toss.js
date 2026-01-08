let score=JSON.parse(localStorage.getItem('score'));
if (!score) {
    score = { head: 0, tail: 0 };
}
function toss(){
    const ca=Math.random();
    let cas;
    if(ca>=0 && ca<1/2){
        cas="Tail";
    }
    else{
        cas="Head";
    }
    if(cas==="Tail"){
        score.tail+=1;
    }
    else{
        score.head+=1;
    }
    localStorage.setItem('score',JSON.stringify(score));
    window.alert(`Heads:${score.head}
Tails:${score.tail}`);
    const imgele=document.getElementById("img");
    const pele=document.getElementById("ans");
    imgele.src=`images/${cas}.png`;
    imgele.style.display="block";
    pele.textContent=`It's ${cas}`;
}
function reset(){
    localStorage.removeItem('score');
    score = { head: 0, tail: 0 };
}