import { getRndFloat, getRndInteger } from "./random.js";

const snow = document.querySelector(".snow") as HTMLDivElement;

const SNOWFLAKE_COUNT = 200;
const ANIMATION_DURATION = { min: 20, max: 30 };
const FONT_SIZE = { min: 0.7, max: 1.5 };

function createSnowflake(): HTMLDivElement {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");

    const isGreen = Math.random() < 0.5;
    snowflake.textContent = isGreen ? "•" : "*";
    snowflake.classList.add(isGreen ? "snowflake--green" : "snowflake--red");

    return snowflake;
}

function styleSnowflake(snowflake: HTMLDivElement, totalCount: number): void {
    snowflake.style.fontSize = `${getRndFloat(FONT_SIZE.min, FONT_SIZE.max)}em`;
    snowflake.style.animationDuration = `${getRndInteger(
        ANIMATION_DURATION.min,
        ANIMATION_DURATION.max
    )}s`;
    snowflake.style.animationDelay = `${getRndInteger(-1, totalCount / 2)}s`;
    snowflake.style.left = `${getRndInteger(0, 100)}vw`;
}

for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
    snow.appendChild(createSnowflake());
}

const snowflakes = document.querySelectorAll<HTMLDivElement>(".snowflake");
snowflakes.forEach((snowflake) => styleSnowflake(snowflake, snowflakes.length));
