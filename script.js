// ─── Game State ───────────────────────────────────────────
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let playerWins = 0;
let computerWins = 0;
let draws = 0;

// ─── Winning Combinations ─────────────────────────────────
const winPatterns = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal
  [2, 4, 6], // anti-diagonal
];

// ─── DOM Elements ─────────────────────────────────────────
const boxes = document.querySelectorAll(".box");
const gameStatus = document.getElementById("gameStatus");
const resetButton = document.getElementById("reset");

// ─── Check Winner ─────────────────────────────────────────
function checkWinner(player) {
  return winPatterns.some((pattern) =>
    pattern.every((index) => board[index] === player)
  );
}

// ─── Check Draw ───────────────────────────────────────────
function checkDraw() {
  return board.every((cell) => cell !== "");
}

// ─── Show Result ──────────────────────────────────────────
function showResult(message) {
  alert(message);
  resetGame();
}

// ─── Lock All Boxes ───────────────────────────────────────
function lockBoard() {
  gameActive = false;
}

// ─── Update Score ─────────────────────────────────────────
function updateScore(winner) {
  if (winner === "player") playerWins++;
  else if (winner === "computer") computerWins++;
  else draws++;

  document.getElementById("playerScore").textContent = playerWins;
  document.getElementById("computerScore").textContent = computerWins;
  document.getElementById("drawScore").textContent = draws;
}

// ─── Computer Move (random) ───────────────────────────────
function computerMove() {
  const empty = board
    .map((val, idx) => (val === "" ? idx : null))
    .filter((idx) => idx !== null);

  if (empty.length === 0) return;

  const chosen = empty[Math.floor(Math.random() * empty.length)];
  board[chosen] = "O";
  boxes[chosen].querySelector(".boxtext").textContent = "O";

  if (checkWinner("O")) {
    gameStatus.textContent = "Computer wins!";
    lockBoard();
    updateScore("computer");
    setTimeout(() => showResult("💻 Computer Wins!"), 400);
    return;
  }

  if (checkDraw()) {
    gameStatus.textContent = "It's a draw!";
    lockBoard();
    updateScore("draw");
    setTimeout(() => showResult("🤝 It's a Draw!"), 400);
    return;
  }

  gameStatus.textContent = "Your Turn (X)";
}

// ─── Handle Player Click ──────────────────────────────────
function handleClick(index) {
  if (!gameActive || board[index] !== "") return;

  board[index] = "X";
  boxes[index].querySelector(".boxtext").textContent = "X";

  if (checkWinner("X")) {
    gameStatus.textContent = "You win!";
    lockBoard();
    updateScore("player");
    setTimeout(() => showResult("🎉 You Win!"), 400);
    return;
  }

  if (checkDraw()) {
    gameStatus.textContent = "It's a draw!";
    lockBoard();
    updateScore("draw");
    setTimeout(() => showResult("🤝 It's a Draw!"), 400);
    return;
  }

  gameStatus.textContent = "Computer is thinking...";
  setTimeout(computerMove, 500);
}

// ─── Attach Click Listeners ───────────────────────────────
boxes.forEach((box, index) => {
  box.addEventListener("click", () => handleClick(index));
});

// ─── Reset Game ───────────────────────────────────────────
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  boxes.forEach((box) => {
    box.querySelector(".boxtext").textContent = "";
  });
  gameStatus.textContent = "Your Turn (X)";
}

resetButton.addEventListener("click", resetGame);