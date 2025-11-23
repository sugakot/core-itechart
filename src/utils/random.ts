function generateInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateFloat(min: number, max: number, decimals: number = 1): number {
    return Number((Math.random() * (max - min) + min).toFixed(decimals));
}

export { generateInt, generateFloat };
