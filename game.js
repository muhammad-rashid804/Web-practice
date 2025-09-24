//in this project i use "moduler" way of programing 
 let userScore=0;
let comScore=0;
const choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

//computer choice from 6 to 11
const genCompChoice=()=>
{
const options=["rock","paper","scissors"];
const randIdx=Math.floor(Math.random()*3);
return options[randIdx];
}
//draw game 
let drawGame=()=>
{
  console.log("Game was Draw");
  msg.innerText="Game was draw!";
  msg.style.backgroundColor="pink";
}
//Show Winer
let showWiner=(userWin,userChoice,compChoice)=>
{
  if(userWin)
  {
    userScore++;
    console.log(`Your ${userChoice} beats ${compChoice}`);
    msg.innerText=`You Win!Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
    userScorePara.innerText=userScore;
  }else
  {
    comScore++;
    console.log("You lose!");
     msg.innerText=`You lose!Computer ${compChoice} beats ${userChoice}`;
     msg.style.backgroundColor="red";
     compScorePara.innerText=comScore;
  }
}

//play Game 
const playGame=(userChoice)=>{
console.log(`You ${userChoice}`);
const compChoice=genCompChoice();
console.log(`Computer choce ${compChoice}`);
if(userChoice===compChoice)
{
  drawGame();
}else{
  let userWin=true;
  if(userChoice==="rock")
  {
  userWin=compChoice==="paper"? false:true;
  }else if(userChoice==="paper")
  {
    userWin=compChoice==="scissors"?false:true;
  }else{
    userWin=compChoice==="rock"?false:true;
  }
  showWiner(userWin,userChoice,compChoice);
}
};
//user choice from line 14 to 20
choices.forEach((choice)=>{
  choice.addEventListener("click",()=>{
    let userChoice=choice.getAttribute("id");
    playGame(userChoice);
  });
})
