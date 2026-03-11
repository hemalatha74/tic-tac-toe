const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const newGameBtn = document.getElementById('newGameBtn');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;

const combos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function createBoard() {
  boardElement.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.textContent = board[i] || '';
    if (board[i] || gameOver) cell.classList.add('disabled');

    cell.addEventListener('click', () => handleMove(i, cell));
    boardElement.appendChild(cell);
  }
}

function checkWinner() {
  for (const [a, b, c] of combos) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every((x) => x !== null)) {
    return 'draw';
  }
  return null;
}

function handleMove(index, cell) {
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add('disabled');

  const winner = checkWinner();
  if (winner) {
    gameOver = true;
    if (winner === 'draw') {
      statusElement.textContent = 'Draw! No winner.';
    } else {
      statusElement.textContent = `Player ${winner} wins!`;
    }
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusElement.textContent = `Player ${currentPlayer}'s turn`;
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  statusElement.textContent = "Player X's turn";
  createBoard();
}

newGameBtn.addEventListener('click', resetGame);

resetGame();
