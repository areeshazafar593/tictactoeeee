const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "💖";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

function handleClick() {
    const index = this.getAttribute("data-index");

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    if (checkWinner()) {
        statusText.textContent = currentPlayer + " Wins! 🎉";
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "Draw! 🌸";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "💖" ? "🌷" : "💖";
    statusText.textContent = currentPlayer + "'s Turn";
}

function checkWinner() {
    return winningCombinations.some(combo => {
        return combo.every(index => board[index] === currentPlayer);
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "💖";

    statusText.textContent = "💖's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}
