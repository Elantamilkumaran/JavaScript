//event listeners,events=click,mouseover,mouseout
//.addEventListener(event,callback);
const box=document.getElementById("mybox");
const btn=document.getElementById("mybutton");
btn.addEventListener("click",(event)=>{
    box.style.backgroundColor="tomato";
    box.textContent="ouch 😗";
});
btn.addEventListener("mouseover",(event)=>{
    box.style.backgroundColor="yellow";
    box.textContent="don't do it 🤷‍♂️";
});
btn.addEventListener("mouseout",(event)=>{
    box.style.backgroundColor="green";
    box.textContent="Click me 😊";
});