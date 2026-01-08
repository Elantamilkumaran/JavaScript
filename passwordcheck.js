function generatepassword(passwordlength,includelcase,includeucase,includenumbers,includesymbols){
    const lcase="abcdefghijklmnopqrstuvwxyz";
    const ucase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers="0123456789";
    const symbols="!@#$%^&*()-_=+";
    let allowedchars="";
    let password="";
    allowedchars+=includelcase?lcase:"";
    allowedchars+=includeucase?ucase:"";
    allowedchars+=includenumbers?numbers:"";
    allowedchars+=includesymbols?symbols:"";
    if(passwordlength<=0){
        return `(passwordlength must be atleast 1)`;
    }
    if(allowedchars.length===0){
        return `(Atleas 1 set of character needs to selected)`;
    }
    for(let i=0;i<passwordlength;i++){
        const randomindex=Math.floor(Math.random()*allowedchars.length);
        password+=allowedchars[randomindex];
    }
    return password;
}
const passwordlength=12;
const includelcase=true;
const includeucase=true;
const includenumbers=true;
const includesymbols=true;
const password=generatepassword(passwordlength,
    includelcase,
    includeucase,
    includenumbers,
    includesymbols);
console.log(`Generated password: ${password}`);