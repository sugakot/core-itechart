const generateTimerDuration = (): number => {
    const MAX_MILLISECONDS = 10000;
    const MIN_MILLISECONDS = 3000;
    return Math.floor(Math.random() * (MAX_MILLISECONDS - MIN_MILLISECONDS + 1)) + MIN_MILLISECONDS;
};

const getCurrentTime = (): number => {
    return Date.now();
};

export { generateTimerDuration, getCurrentTime };
