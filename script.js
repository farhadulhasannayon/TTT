const cells = document.querySelectorAll(".cell");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");

const WINS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

let board, current, over;

function start() {
  board = Array(9).fill("");
  current = "X";
  over = false;
  statusEl.textContent = "Player X's turn";
  cells.forEach(c => {
    c.textContent = "";
    c.disabled = false;
    c.classList.remove("win");
    c.style.color = "";
  });
}

function handleClick(e) {
  const i = Number(e.target.dataset.i);
  if (over || board[i]) return;

  board[i] = current;
  e.target.textContent = current;
  e.target.style.color = current === "X" ? "#ef4444" : "#2563eb";

  const line = WINS.find(l => l.every(idx => board[idx] === current));
  if (line) {
    line.forEach(idx => cells[idx].classList.add("win"));
    statusEl.textContent = `Player ${current} wins!`;
    over = true;
    return;
  }
  if (board.every(Boolean)) {
    statusEl.textContent = "It's a draw!";
    over = true;
    return;
  }
  current = current === "X" ? "O" : "X";
  statusEl.textContent = `Player ${current}'s turn`;
}

cells.forEach(c => c.addEventListener("click", handleClick));
resetBtn.addEventListener("click", start);
start();