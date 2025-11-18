import { generateTimerDuration, getCurrentTime } from "./timerHelper.js";
import { GameState, CssClass } from "../types/types.js";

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
let timerIds: number[] = [];

const setState = (newState: GameState): void => {
    if (currentState === newState) return;
    currentState = newState;
    updateUI();
};

const updateUI = (): void => {
    if (!gameField) return;

    gameField.classList.remove(CssClass.GameFieldRed, CssClass.GameFieldYellow);

    switch (currentState) {
        case GameState.Initial:
            gameField?.classList.add(CssClass.GameFieldRed);
            gameField.innerText = "Click 'Start' to play the game";
            startBtn?.classList.remove(CssClass.Disabled);
            stopBtn?.classList.add(CssClass.Disabled);
            break;

        case GameState.Waiting:
            gameField?.classList.add(CssClass.GameFieldRed);
            gameField.innerText = "Wait...";
            startBtn?.classList.add(CssClass.Disabled);
            stopBtn?.classList.add(CssClass.Disabled);
            break;

        case GameState.Active:
            gameField?.classList.add(CssClass.GameFieldYellow);
            gameField.innerText = "Click now!";
            startBtn?.classList.add(CssClass.Disabled);
            stopBtn?.classList.remove(CssClass.Disabled);
            break;

        case GameState.Finished:
            gameField?.classList.add(CssClass.GameFieldYellow);
            gameField.innerText = "Game over! Click 'Restart' to play again.";
            startBtn?.classList.add(CssClass.Disabled);
            stopBtn?.classList.add(CssClass.Disabled);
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
    timerIds.push(timerId);
};

const stopGame = (): void => {
    if (currentState !== GameState.Active) return;

    if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
    }

    const clickTime = getCurrentTime();
    const reactionTime = Math.max(0, clickTime - startTime!);

    setState(GameState.Finished);
    showResults(reactionTime);
};

const restartGame = (): void => {
    timerIds.forEach((id) => window.clearTimeout(id));
    timerIds = [];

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
