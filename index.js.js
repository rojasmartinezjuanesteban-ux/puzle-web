const boardElement = document.getElementById('board');
const movesElement = document.getElementById('moves');
const timerElement = document.getElementById('timer');
const shuffleBtn = document.getElementById('shuffle-btn');
const messageElement = document.getElementById('message');

const size = 3; // Cuadrícula 3x3
let tiles = [];
let moves = 0;
let seconds = 0;
let timerInterval = null;
let isGameActive = false;

// Inicializar el juego
function initGame() {
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, null];
    shuffleTiles();
}

// Mezclar realizando movimientos válidos para garantizar que tenga solución
function shuffleTiles() {
    clearInterval(timerInterval);
    moves = 0;
    seconds = 0;
    isGameActive = true;
    messageElement.textContent = '';
    updateStats();

    // Realizar 100 movimientos aleatorios válidos desde el estado resuelto
    let emptyIndex = tiles.indexOf(null);
    let previousIndex = -1;

    for (let i = 0; i < 100; i++) {
        const neighbors = getNeighbors(emptyIndex).filter(idx => idx !== previousIndex);
        const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
        [tiles[emptyIndex], tiles[randomNeighbor]] = [tiles[randomNeighbor], tiles[emptyIndex]];
        previousIndex = emptyIndex;
        emptyIndex = randomNeighbor;
    }

    renderBoard();
    startTimer();
}

// Obtener índices adyacentes al espacio vacío
function getNeighbors(index) {
    const neighbors = [];
    const row = Math.floor(index / size);
    const col = index % size;

    if (row > 0) neighbors.push(index - size); // Arriba
    if (row < size - 1) neighbors.push(index + size); // Abajo
    if (col > 0) neighbors.push(index - 1); // Izquierda
    if (col < size - 1) neighbors.push(index + 1); // Derecha

    return neighbors;
}

// Renderizar el tablero en el DOM
function renderBoard() {
    boardElement.innerHTML = '';
    tiles.forEach((value, index) => {
        const tile = document.createElement('div');
        tile.classList.add('tile');

        if (value === null) {
            tile.classList.add('empty');
        } else {
            tile.textContent = value;
            if (value === index + 1) {
                tile.classList.add('correct');
            }
            tile.addEventListener('click', () => handleTileClick(index));
        }

        boardElement.appendChild(tile);
    });
}

// Manejar el clic en una ficha
function handleTileClick(index) {
    if (!isGameActive) return;

    const emptyIndex = tiles.indexOf(null);
    const neighbors = getNeighbors(emptyIndex);

    if (neighbors.includes(index)) {
        // Intercambiar ficha con el espacio vacío
        [tiles[emptyIndex], tiles[index]] = [tiles[index], tiles[emptyIndex]];
        moves++;
        updateStats();
        renderBoard();
        checkWin();
    }
}

// Comprobar si el jugador ha ganado
function checkWin() {
    const isWon = tiles.slice(0, -1).every((val, idx) => val === idx + 1);
    if (isWon) {
        isGameActive = false;
        clearInterval(timerInterval);
        messageElement.textContent = `¡Felicidades! Resuelto en ${moves} movimientos.`;
    }
}

// Temporizador y estadísticas
function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        updateStats();
    }, 1000);
}

function updateStats() {
    movesElement.textContent = moves;
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    timerElement.textContent = `${mins}:${secs}`;
}

shuffleBtn.addEventListener('click', shuffleTiles);

// Arrancar al cargar
initGame();