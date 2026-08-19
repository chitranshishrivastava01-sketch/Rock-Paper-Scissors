let userscore=0;
let compscore=0;
let userscorepara=document.querySelector("#user");
let compscorepara=document.querySelector("#comp");
let msg=document.querySelector(".msg");
const choices=document.querySelectorAll(".choice");
const gencompchoice=()=>{
    let options=["rock","paper","scissor"];
    let ind=Math.floor(Math.random()*3);
    return options[ind];
}
const drawgame=()=>{
    msg.innerText="Draw, Play again!";
    msg.style.backgroundColor="pink";
}
const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
       msg.innerText=`You win ${userchoice} beats ${compchoice}`;
       msg.style.backgroundColor="green";
    }
    else{
        compscore++;
        compscorepara.innerText=compscore;
       msg.innerText=`You lose ${compchoice} beats ${userchoice}`;
       msg.style.backgroundColor="red";
    }
}
const playgame=(userchoice)=>{
   const compchoice=gencompchoice();
   if(userchoice==compchoice){
    drawgame();
   }
   else{
    let userwin=true;
    if(userchoice=="rock"){
        userwin=compchoice=="paper"?false:true;
    }
    else if(userchoice=="paper"){
        userwin=compchoice=="scissor"?false:true;
    }
    else{
        userwin=compchoice=="rock"?false:true;
    }
    showwinner(userwin,userchoice,compchoice)
   }
}
choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
       const userchoice=choice.getAttribute("id");
       playgame(userchoice);
    })
});