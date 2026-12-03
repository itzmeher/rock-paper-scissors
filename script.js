const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");

const roundResult = document.querySelector("#round-result");
const gameResult = document.querySelector("#game-result");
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
let humanScore = 0;
let computerScore = 0;
let gameOver = false;
function playRound(humanChoice, computerChoice) {
       if(gameOver){
        return;
       }
       humanChoice = humanChoice.toLowerCase();
       if(humanChoice==computerChoice){
        roundResult.textContent = "tie"
       }
       else if((humanChoice === "rock" && computerChoice === "scissors" )|| (humanChoice === "paper" && computerChoice === "rock" )||(humanChoice === "scissors" && computerChoice === "paper")){
        roundResult.textContent = "You win!"
        humanScore++;
        playerScoreDisplay.textContent = humanScore;
       }
       else if((computerChoice === "rock" && humanChoice === "scissors")||(computerChoice === "paper" && humanChoice === "rock" )||(computerChoice === "scissors" && humanChoice === "paper")){
        roundResult.textContent = "You lose!"
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
       }
       if( humanScore === 5 || computerScore ===5 ){
        gameOver = true;
       }
       if(humanScore === 5){
        gameResult.textContent = "You won the game!"
       }
       else if(computerScore === 5){
        gameResult.textContent = "Computer won the game!"
       }

       
}
const buttons = document.querySelectorAll(".buttons button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.id, getComputerChoice());
    });
});