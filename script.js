const startBtn = document.getElementById('startBtn');
const gameBoard = document.getElementById('gameBoard');

const colors = [
  '#e74c3c', '#3498db', '#2ecc71', '#9b59b6', '#f39c12',
  '#fd79a8', '#8e5a2a', '#1abc9c', '#f1c40f', '#2d3436'
];

startBtn.addEventListener('click', startGame);

function startGame() {
  gameBoard.innerHTML = '';

  for (let number = 1; number <= 10; number++) {
    const box = document.createElement('div');
    box.className = 'box';

    box.style.backgroundColor = colors[number - 1];
    box.textContent = '?';
    box.dataset.value = number;

    box.addEventListener('click', () => {
      box.textContent = box.dataset.value;
    });

    gameBoard.appendChild(box);
  }
}
