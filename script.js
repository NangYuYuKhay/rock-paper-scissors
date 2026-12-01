function getComputerChoice() {
    let randomNum = Math.floor(Math.random() * 10)
    if (randomNum < 3) {
        return "rock"
    } else if (randomNum >= 3 && randomNum <= 6) {
        return "paper"
    } else {
        return "scissors"
    }
}
function getHumanChoice() {
    return prompt("Choose one: rock, paper or scissors.").toLowerCase();
}
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice) {
        if ((humanChoice == "rock" && computerChoice == "scissors")
            || (humanChoice == "paper" && computerChoice == "rock")
            || (humanChoice == "scissors" && computerChoice == "paper")
        ) {
            console.log(`You won! ${humanChoice} beats ${computerChoice}`)
            humanScore++;
        } else if (humanChoice == computerChoice) {
            console.log("Draw");
        } else {
            console.log(`You lost! ${computerChoice} beats ${humanChoice}`)
            computerScore++;
        }
    }
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    console.log(`Human gets ${humanScore} scores and Computer gets ${computerScore} scores.`)
    if (humanScore > computerScore) {
        console.log("Congratulation <3 Winner is YOU.")
    } else {
        console.log("Winner is COMPUTER. Refresh to play again.")
    }
}
playGame();
