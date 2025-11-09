const resultElement = document.querySelector(".js-result-div");
const restartElement = document.querySelector(".js-restart-button");
let style = "";
let score = JSON.parse(localStorage.getItem("score"));

if (score === null) {
  score = {
    wins: 0,
    loses: 0,
    ties: 0,
  };
}

resultElement.innerHTML = `<p>Wins : ${score.wins}, Loses : ${score.loses}, Ties : ${score.ties}</p>`;

function playGame(playerMove) {
  let computerMove = "";
  const number = Math.random();

  let result = "";
  let html = "";

  if (0 < number && number < 1 / 3) {
    computerMove = "✊";
  } else if (1 / 3 < number && number < 2 / 3) {
    computerMove = "🖐";
  } else if (2 / 3 < number && number < 1) {
    computerMove = "✌";
  }

  // Tie result
  if (playerMove == computerMove) {
    result = "Tie";
    score.ties += 1;
    style = "";
  }

  // Rock result
  if (playerMove === "✊" && computerMove === "🖐") {
    result = "Lose";
    score.loses += 1;
    style = "result-bad";
  } else if (playerMove === "✊" && computerMove === "✌") {
    result = "Win";
    score.wins += 1;
    style = "result-good";
  }

  // Paper result
  if (playerMove === "🖐" && computerMove === "✌") {
    result = "Lose";
    score.loses += 1;
    style = "result-bad";
  } else if (playerMove === "🖐" && computerMove === "✊") {
    result = "Win";
    score.wins += 1;
    style = "result-good";
  }

  // Scissors result
  if (playerMove === "✌" && computerMove === "✊") {
    result = "Lose";
    score.loses += 1;
    style = "result-bad";
  } else if (playerMove === "✌" && computerMove === "🖐") {
    result = "Win";
    score.wins += 1;
    style = "result-good";
  }

  localStorage.setItem("score", JSON.stringify(score));

  html = `
    <p>You ${playerMove} - ${computerMove} Computer</p>
    <p class=${style}>You ${result}</p>
    <p>Wins : ${score.wins}, Loses : ${score.loses}, Ties : ${score.ties}</p>
  `;

  resultElement.innerHTML = html;
}

restartElement.addEventListener("click", () => {
  score = {
    wins: 0,
    ties: 0,
    loses: 0,
  };
  localStorage.clear(score);
  resultElement.innerHTML = `<p>Wins : 0, Loses : 0, Ties : 0</p>`;
});
