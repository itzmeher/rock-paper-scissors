function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber<0.33) {
        return "rock";
    }
    else if (randomNumber<0.66) {
        return "paper";
    }
    else {
        return "scissors";
    }
}
console.log(getComputerChoice());
function getHumanChoice() {

    let choice = window.prompt("Enter rock, paper, or scissors:");

    console.log("Your choice:", choice);

    return choice;
}
let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice, computerChoice) {
       humanChoice = humanChoice.toLowerCase();
       if(humanChoice==computerChoice){
        console.log("tie");
       }
       else if((humanChoice === "rock" && computerChoice === "scissors" )|| (humanChoice === "paper" && computerChoice === "rock" )||(humanChoice === "scissors" && computerChoice === "paper")){
        console.log("You win!");
        humanScore++;
       }
       else if((computerChoice === "rock" && humanChoice === "scissors")||(computerChoice === "paper" && humanChoice === "rock" )||(computerChoice === "scissors" && humanChoice === "paper")){
        console.log("You lose!");
        computerScore++;
       }
       
}
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    for (let i = 0; i < 5; i++) {
     const humanSelection = getHumanChoice();
     const computerSelection = getComputerChoice();
     playRound(humanSelection,computerSelection);
}
}
playGame();
if (humanScore > computerScore) {
    console.log("You won the game!");
}
else if (computerScore > humanScore) {
    console.log("Computer won the game!");
}
else {
    console.log("It's a tie!");
}