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

let humanscore=0;
let computerscore=0;
let playgame=0;

function playround(humanchoice, computerchoice) 

{  if (playgame >= 5) {
    console.log("Game over!");
    return;
  }
    
    if (humanchoice === computerchoice) {
        console.log("It's a tie!");
        
    } else if ((humanchoice === "rock" && computerchoice === "scissors") ||
               (humanchoice === "paper" && computerchoice === "rock") ||
               (humanchoice === "scissors" && computerchoice === "paper")) {
        console.log("You win!");
        humanscore++;
        
        
    } else {
        console.log("Computer wins!");
        computerscore++;
        
        
    }
    playgame++;


if(playgame===5)
    console.log("Final Score - You: " + humanscore + " Computer: " + computerscore);}

const rockButton = document.querySelector("#rock");
rockButton.addEventListener("click", function() {
    playround("rock", getcomputerchoice());
});
const paperButton = document.querySelector("#paper");
paperButton.addEventListener("click", function() {
    playround("paper", getcomputerchoice());
});  
const scissorsButton = document.querySelector("#scissors");
scissorsButton.addEventListener("click", function() {
    playround("scissors", getcomputerchoice());
});