let board = [[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]];
let currentPlayer = "X";

function printBoard() {
    console.clear();
    board.forEach(row => console.log(row.join(" | ")));
}

function checkWinner(player) {
    for (let i = 0; i < 3; i++) {
        if (board[i].every(cell => cell === player)) return true;
        if ([board[0][i], board[1][i], board[2][i]].every(cell => cell === player)) return true;
    }
    if ([board[0][0], board[1][1], board[2][2]].every(cell => cell === player)) return true;
    if ([board[0][2], board[1][1], board[2][0]].every(cell => cell === player)) return true;
    return false;
}
for (let turn = 0; turn < 9; turn++) {
    printBoard();
    let row = parseInt(prompt(`${currentPlayer}, enter row (0-2):`));
    let col = parseInt(prompt(`${currentPlayer}, enter col (0-2):`));
    if (board[row][col] === " ") {
        board[row][col] = currentPlayer;
        if (checkWinner(currentPlayer)) {
            printBoard();
            alert(`${currentPlayer} wins!`);
            break;
        }
        currentPlayer = currentPlayer === "X" ? "O" : "X";
    } else {
        alert("Cell already taken. Try again.");
        turn--;
    }
}
if (!checkWinner("X") && !checkWinner("O")) {
    printBoard();
    alert("It's a draw!");
}
