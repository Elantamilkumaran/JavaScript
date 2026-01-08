const textbox=document.getElementById("textbox");
const ctf=document.getElementById("ctf");
const ftc=document.getElementById("ftc");
const res=document.getElementById("res");
let temp;
function convert(){
    if(ctf.checked)
    {
        temp=Number(textbox.value);
        temp=temp*9/5+32;
        res.textContent=temp.toFixed(1)+"F";
    }
    else if(ftc.checked){
        temp=Number(textbox.value);
        temp=( temp-32)*(5/9);
        res.textContent=temp.toFixed(1)+"C";
    }
    else{
        res.textContent="select a unit";
    }
}