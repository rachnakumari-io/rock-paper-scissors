function getcomputerchoice() {
    const choices = ["rock", "paper", "scissors"];
    let num=Math.random();
    if (num<0.33)
      {  console.log("rock");
        return("rock");}
       
    else if (num<0.66)
       {console.log("paper");
       return("paper");}
    else
       { console.log("scissors");
        return("scissors");}
}
function gethumanchoice() {
    const choices = ["rock", "paper", "scissors"];
    let humanChoice = prompt("rock, paper, or scissors?");
    console.log(humanChoice);
    return humanChoice;
}
let humanscore=0;
let computerscore=0;
let playgame=0;

function playround(humanchoice, computerchoice) 

{    if (humanchoice === computerchoice) {
        console.log("It's a tie!");
        playgame++;
    } else if ((humanchoice === "rock" && computerchoice === "scissors") ||
               (humanchoice === "paper" && computerchoice === "rock") ||
               (humanchoice === "scissors" && computerchoice === "paper")) {
        console.log("You win!");
        humanscore++;
        playgame++;
        
    } else {
        console.log("Computer wins!");
        computerscore++;
        playgame++;
        
    }
}
for (let i = 0; i < 5; i++) {
let humanchoice=gethumanchoice();
let computerchoice=getcomputerchoice();

playround(humanchoice, computerchoice);}
if(playgame===5)
    console.log("Final Score - You: " + humanscore + " Computer: " + computerscore);
