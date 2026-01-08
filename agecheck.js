const mytext=document.getElementById("mytext");
const mysubmit=document.getElementById("mysubmit");
const ans=document.getElementById("ans");
let age;
mysubmit.onclick=function(){
    age=mytext.value;
    age=Number(age);
    if(age>=18){
        ans.textContent=`Your eligible to enter this website`;
    }
    else if(age==0){
        ans.textContent=`Your new born baby`;
    }
    else{
        ans.textContent=`Your not eligible to enter this website`;
    }
}