let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// Status display
let statusDisplay = document.getElementById("status");
statusDisplay.innerHTML = currentPlayer + "'s turn";

// Winning combinations
let winningLines = [
  [0,1,2], [3,4,5], [6,7,8],  // rows
  [0,3,6], [1,4,7], [2,5,8],  // columns
  [0,4,8], [2,4,6]            // diagonals
];

// Select all cells
let btn1 = document.querySelectorAll(".box1");

// Add click event to each cell
btn1.forEach((cell, index) => {
  cell.addEventListener("click", () => {

    // Ignore click if cell is filled or game over
    if (!gameActive || board[index] !== "") return;

    // Fill the cell
    cell.innerHTML = currentPlayer;
cell.classList.add(currentPlayer); // Adds "X" or "O" class

    board[index] = currentPlayer;

    // Check for winner
    let winner = null;
    winningLines.forEach(line => {
      const [a,b,c] = line;
      if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
        winner = board[a];
        gameActive = false;
      }
    });

    // Update status
    if (winner) {
  statusDisplay.innerHTML = winner + " wins!";
  setTimeout(resetGame, 2000); // resets after 2 seconds
} else if (!board.includes("")) {
  statusDisplay.innerHTML = "It's a Draw!";
  setTimeout(resetGame, 2000); // resets after 2 seconds
}

    else {
      // Switch player
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusDisplay.innerHTML = currentPlayer + "'s turn";
    }
  });
});
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusDisplay.innerHTML = currentPlayer + "'s turn";

  // Clear all the cell contents
  btn1.forEach(cell => {
    cell.innerHTML = "";
  });
}
