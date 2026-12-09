const rock = document.getElementById("rock")
const paper = document.getElementById("paper")
const scissors = document.getElementById("scissors")
const result = document.createElement("div")
const body = document.querySelector("body")
const userScores = document.getElementById("userScore")
const computerScores = document.getElementById("computerScore")
const retryBtn = document.createElement("button")
retryBtn.textContent = "Play again"
retryBtn.style.marginTop = "20px"
retryBtn.style.backgroundColor = "pink"
retryBtn.style.color = "black"
body.appendChild(result)
result.style.color = "green"
result.style.paddingTop = "20px"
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
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice) {
        if (humanScore < 5 && computerScore < 5) {
            if ((humanChoice == "rock" && computerChoice == "scissors")
                || (humanChoice == "paper" && computerChoice == "rock")
                || (humanChoice == "scissors" && computerChoice == "paper")
            ) {
                result.textContent = `You won! ${humanChoice} beats ${computerChoice}`
                humanScore++;
            } else if (humanChoice == computerChoice) {
                result.textContent = "It's a tie."
            } else {
                result.textContent = `You lost! ${computerChoice} beats ${humanChoice}`
                computerScore++;
            }
            computerScores.textContent = "Computer score: " + computerScore;
            userScores.textContent = "User score: " + humanScore;
        }
        
        if (humanScore == 5) {
            result.textContent = "Congratulation <3 Winner is YOU."
            afterGame();
        } else if (computerScore == 5) {
            result.textContent = "Winner is COMPUTER :("
            afterGame();
        }
        function afterGame() {
            computerScores.remove()
            userScores.remove()
            body.appendChild(retryBtn)
            rock.classList.add("disabledbtn")
            paper.classList.add("disabledbtn")
            scissors.classList.add("disabledbtn")
        }
        retryBtn.addEventListener("click", () => window.location.reload());


    }
    rock.addEventListener("click", () => playRound("rock", getComputerChoice()))
    paper.addEventListener("click", () => playRound("paper", getComputerChoice()))
    scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()))
}

playGame();
