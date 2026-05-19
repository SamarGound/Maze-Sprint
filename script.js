
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const message = document.getElementById("message");
const levelText = document.getElementById("level");

let level = 1;
let gridSize = 10;
let cellSize = canvas.width / gridSize;
let player1, player2, goal, walls;
let gameActive = true;

// Start a level
function startLevel() {
  message.textContent = "";
  gameActive = true;
  gridSize = 8 + level * 2;
  cellSize = canvas.width / gridSize;

  player1 = { x: 0, y: 0, color: "#ff4757" };
  player2 = { x: 0, y: 1, color: "#1e90ff" };
  goal = { x: gridSize - 1, y: gridSize - 1 };

  walls = [];
  generateWalls();
  drawGame();
}

function generateWalls() {
  let pathCells = new Set();
  for (let i = 0; i < gridSize; i++) {
    pathCells.add(`${i},${i}`);
    if (i < gridSize - 1) pathCells.add(`${i},${i + 1}`);
  }

  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      const key = `${x},${y}`;
      if (!pathCells.has(key) && Math.random() < 0.22) {
        if (!((x === 0 && (y === 0 || y === 1)) || (x === gridSize - 1 && y === gridSize - 1))) {
          walls.push({ x, y });
        }
      }
    }
  }
}

function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background grid
  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      ctx.strokeStyle = "#1f2a40";
      ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
    }
  }

  // Draw walls
  walls.forEach(w => {
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#5f27cd");
    gradient.addColorStop(1, "#341f97");
    ctx.fillStyle = gradient;
    ctx.fillRect(w.x * cellSize, w.y * cellSize, cellSize, cellSize);
  });

  // Draw goal
  ctx.fillStyle = "#2ed573";
  ctx.fillRect(goal.x * cellSize, goal.y * cellSize, cellSize, cellSize);

  // Draw players
  drawPlayer(player1);
  drawPlayer(player2);
}

function drawPlayer(player) {
  ctx.fillStyle = player.color;
  ctx.beginPath();
  ctx.arc(
    player.x * cellSize + cellSize / 2,
    player.y * cellSize + cellSize / 2,
    cellSize / 2.5,
    0,
    Math.PI * 2
  );
  ctx.shadowBlur = 15;
  ctx.shadowColor = player.color;
  ctx.fill();
  ctx.shadowBlur = 0;
}

function isWall(x, y) {
  return walls.some(w => w.x === x && w.y === y);
}

function move(player, dx, dy) {
  if (!gameActive) return;
  let nx = player.x + dx;
  let ny = player.y + dy;

  if (nx >= 0 && ny >= 0 && nx < gridSize && ny < gridSize && !isWall(nx, ny)) {
    player.x = nx;
    player.y = ny;
  }

  checkWin();
  drawGame();
}

function checkWin() {
  if (player1.x === goal.x && player1.y === goal.y) endGame("Player 1 (Red)");
  if (player2.x === goal.x && player2.y === goal.y) endGame("Player 2 (Blue)");
}

function endGame(winner) {
  message.textContent = `${winner} Wins! 🎉`;
  message.style.color = "#00ff88";
  gameActive = false;

  setTimeout(() => {
    if (level < 3) {
      level++;
      levelText.textContent = "Level: " + level;
      startLevel();
    } else {
      message.textContent = `${winner} is the Final Winner! 🏆`;
    }
  }, 1200);
}

// Keyboard controls
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    // Player 1
    case "w": move(player1, 0, -1); break;
    case "a": move(player1, -1, 0); break;
    case "s": move(player1, 0, 1); break;
    case "d": move(player1, 1, 0); break;
    // Player 2
    case "ArrowUp": move(player2, 0, -1); break;
    case "ArrowLeft": move(player2, -1, 0); break;
    case "ArrowDown": move(player2, 0, 1); break;
    case "ArrowRight": move(player2, 1, 0); break;
  }
});

startLevel();
