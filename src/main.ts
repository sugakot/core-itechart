import { generateTimerDuration, getCurrentTime } from "./utils/timerHelper";
import type { GameState } from "./utils/types";

const startBtn = document.getElementById("start-btn") as HTMLButtonElement | null;
const stopBtn = document.getElementById("stop-btn") as HTMLButtonElement | null;
const restartBtn = document.getElementById("restart-btn") as HTMLButtonElement | null;

const gameField = document.getElementById("game-field") as HTMLElement | null;

if (!startBtn || !stopBtn || !restartBtn || !gameField) {
    console.error("Crucial game elements are missing - playing is impossible");
}

let timerId: number | undefined;
let startTime: number | undefined;
let duration: number;
let clickTime: number | undefined;

const showResults = (reactionTime: number): void => {
    if (reactionTime < duration) {
        window.alert("Click too soon");
    } else {
        const actualReaction = reactionTime - duration;
        window.alert(`Reaction time: ${actualReaction} ms`);
    }
};

const updateGameScreen = (state: GameState): void => {
    let isActive = state === "active";

    gameField?.classList.toggle("red", !isActive);
    gameField?.classList.toggle("green", isActive);
};

const updateStartButton = (state: GameState): void => {
    let isDisabled = state === "active";

    startBtn?.classList.toggle("disabled", isDisabled);
};

const startGame = () => {
    duration = generateTimerDuration();
    startTime = getCurrentTime();

    timerId = window.setTimeout(() => updateGameScreen("active"), duration);

    updateStartButton("active");
};

const stopGame = () => {
    if (!startTime || timerId === undefined) {
        return;
    }

    clickTime = getCurrentTime();
    const elapsedTime = clickTime - startTime;

    if (timerId !== undefined) {
        window.clearTimeout(timerId);
        timerId = undefined;
    }

    showResults(elapsedTime);
};

const restartGame = () => {
    console.log("stop game");

    if (timerId !== undefined) {
        window.clearTimeout(timerId);
        timerId = undefined;
    }

    startTime = undefined;
    clickTime = undefined;

    updateStartButton("initial");
    updateGameScreen("initial");
};

startBtn?.addEventListener("click", startGame);
stopBtn?.addEventListener("click", stopGame);
restartBtn?.addEventListener("click", restartGame);
