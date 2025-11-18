import { generateTimerDuration, getCurrentTime } from "./timerHelper.js";
import { GameState } from "../types/types.js";

const startBtn = document.getElementById("start-btn") as HTMLButtonElement | null;
const stopBtn = document.getElementById("stop-btn") as HTMLButtonElement | null;
const restartBtn = document.getElementById("restart-btn") as HTMLButtonElement | null;
const gameField = document.getElementById("game-field") as HTMLElement | null;
const results = document.getElementById("result") as HTMLSpanElement | null;

if (!startBtn || !stopBtn || !restartBtn || !gameField) {
    console.error("Crucial game elements are missing - playing is impossible");
}

let currentState: GameState = GameState.Initial;
let timerId: number | null = null;
let startTime: number | null = null;
let duration: number | null = null;

const setState = (newState: GameState): void => {
    currentState = newState;
    updateUI();
};

const updateUI = (): void => {
    if (!gameField) return;

    gameField.classList.remove("game-field--red", "game-field--yellow");

    switch (currentState) {
        case GameState.Initial:
            gameField?.classList.add("game-field--red");
            gameField.innerText = "Click 'Start' to play the game";
            startBtn?.classList.remove("disabled");
            stopBtn?.classList.add("disabled");
            break;

        case GameState.Waiting:
            gameField?.classList.add("game-field--red");
            gameField.innerText = "Wait...";
            startBtn?.classList.add("disabled");
            stopBtn?.classList.add("disabled");
            break;

        case GameState.Active:
            gameField?.classList.add("game-field--yellow");
            gameField.innerText = "Click now!";
            startBtn?.classList.add("disabled");
            stopBtn?.classList.remove("disabled");
            break;

        case GameState.Finished:
            gameField?.classList.add("game-field--yellow");
            gameField.innerText = "Game over! Click 'Restart' to play again.";
            startBtn?.classList.add("disabled");
            stopBtn?.classList.add("disabled");
            break;
    }
};

const showResults = (reactionTime: number): void => {
    if (results) results.innerText = `${reactionTime} ms`;
};

const startGame = (): void => {
    if (currentState !== GameState.Initial) return;

    duration = generateTimerDuration();
    startTime = getCurrentTime();

    setState(GameState.Waiting);

    timerId = window.setTimeout(() => {
        setState(GameState.Active);
    }, duration);
};

const stopGame = (): void => {
    if (currentState !== GameState.Active) return;

    if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
    }

    const clickTime = getCurrentTime();
    const reactionTime = clickTime - startTime!;

    setState(GameState.Finished);
    showResults(reactionTime);
};

const restartGame = (): void => {
    if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
    }

    startTime = null;
    duration = null;

    setState(GameState.Initial);
};

updateUI();

startBtn?.addEventListener("click", startGame);
stopBtn?.addEventListener("click", stopGame);
restartBtn?.addEventListener("click", restartGame);
