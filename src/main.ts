import type { GameState } from "./types";

const startBtn = document.getElementById("start-btn") as HTMLButtonElement | null;
const stopBtn = document.getElementById("stop-btn") as HTMLButtonElement | null;
const restartBtn = document.getElementById("restart-btn") as HTMLButtonElement | null;

const gameField = document.getElementById("game-field") as HTMLElement | null;

if (!startBtn || !stopBtn || !restartBtn || !gameField) {
    console.error("Crucial game elements are missing - playing is impossible");
}

let timerId: number | undefined;

const changeGameScreen = (state: GameState) => {
    let isActive = state == "active";

    gameField?.classList.toggle("red", !isActive);
    gameField?.classList.toggle("green", isActive);
};

const startGame = () => {
    console.log("start game");
    timerId = window.setTimeout(() => changeGameScreen("active"), 10000);
};

const stopGame = () => {
    console.log("stop game");
    window.clearInterval(timerId);
    timerId = undefined;
};

const restartGame = () => {
    if (timerId) {
        clearInterval(timerId);
        timerId = undefined;
    }

    changeGameScreen("initial");
};

startBtn?.addEventListener("click", startGame);
stopBtn?.addEventListener("click", stopGame);
restartBtn?.addEventListener("click", restartGame);
