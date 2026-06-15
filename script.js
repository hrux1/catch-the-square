const target = document.getElementById("target");
const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");

let score = 0;
let timeLeft = 30;
let gameRunning = false;
let timer;

function moveTarget() {
    const maxX = gameArea.clientWidth - target.offsetWidth;
    const maxY = gameArea.clientHeight - target.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    target.style.left = x + "px";
    target.style.top = y + "px";
}

target.addEventListener("click", () => {
    if (!gameRunning) return;

    score++;
    scoreText.textContent = `Puntos: ${score}`;

    target.style.background =
        `hsl(${Math.random() * 360}, 80%, 50%)`;

    moveTarget();
});

function startGame() {
    score = 0;
    timeLeft = 30;
    gameRunning = true;

    scoreText.textContent = "Puntos: 0";
    timerText.textContent = "Tiempo: 30";

    moveTarget();

    clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;

        timerText.textContent =
            `Tiempo: ${timeLeft}`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            gameRunning = false;

            alert(
                `⏰ ¡Tiempo terminado!\nTu puntuación fue: ${score}`
            );
        }
    }, 1000);
}