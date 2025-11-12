const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const restartBtn = document.getElementById("restart-btn");

const gameField = document.getElementById("game-field");

if (!startBtn || !stopBtn || !restartBtn || !gameField) {
    console.error("Crucial game elements are missing - playing is impossible");
}

let timerId;

const changeGameScreen = () => {
    gameField.classList.add("green");
    gameField.classList.remove("red");
};

const startGame = () => {
    console.log("start game");
    timerId = setTimeout(changeGameScreen, 10000);
};

const stopGame = () => {
    console.log("stop game");
    clearInterval(timerId);
};

startBtn.addEventListener("click", startGame);
stopBtn.addEventListener("click", stopGame);
