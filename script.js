function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber < 1 / 3) return "rock";
  if (randomNumber < 2 / 3) return "paper";
  return "scissors";
}

function getHumanChoice() {
  const choice = prompt("Enter your choice: rock, paper, or scissors");
  return choice.toLowerCase();
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    // Check for a tie
    if (humanChoice === computerChoice) {
      console.log(`It's a tie! You both chose ${humanChoice}`);
      return "tie"; // Return "tie" instead of just returning
    }

    // Check all winning conditions for human
    if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(
        `You win! ${
          humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)
        } beats ${computerChoice}`
      );
      return "human";
    } else {
      computerScore++;
      console.log(
        `You lose! ${
          computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)
        } beats ${humanChoice}`
      );
      return "computer";
    }
  }

  // Play 5 rounds (not counting ties)
  let roundsPlayed = 0;
  while (roundsPlayed < 5) {
    console.log(`\n--- Round ${roundsPlayed + 1} ---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    const result = playRound(humanSelection, computerSelection);

    // Only increment if it wasn't a tie
    if (result !== "tie") {
      roundsPlayed++;
    }

    console.log(`Score - You: ${humanScore}, Computer: ${computerScore}`);
  }

  // Announce the final winner
  console.log("\n=== GAME OVER ===");
  if (humanScore > computerScore) {
    console.log(
      `You won the game! Final score: ${humanScore} - ${computerScore}`
    );
  } else if (computerScore > humanScore) {
    console.log(
      `Computer won the game! Final score: ${humanScore} - ${computerScore}`
    );
  } else {
    console.log(
      `It's a tie game! Final score: ${humanScore} - ${computerScore}`
    );
  }
}

// Start the game
playGame();
