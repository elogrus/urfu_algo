const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false,
});

let lineNumber = 0;
let n = 0;
const arr = [];

rl.on("line", (line) => {
    const input = line.trim();
    if (lineNumber === 0) {
        n = +input;
    } else {
        arr.push(BigInt(input));
    }
    lineNumber++;
    if (lineNumber > n) rl.close();
}).on("close", () => {
    solve(arr);
});

function maxBigInt(...args) {
    if (args.length === 0) return undefined;
    return args.reduce((max, current) => (current > max ? current : max));
}

function minBigInt(...args) {
    if (args.length === 0) return undefined;
    return args.reduce((min, current) => (current < min ? current : min));
}

function solve(arr) {
    let highest = maxBigInt(arr[0], arr[1]);
    let lowest = minBigInt(arr[0], arr[1]);
    let highestProductOf2 = arr[0] * arr[1];
    let lowestProductOf2 = arr[0] * arr[1];

    let highestProductOf3 = arr[0] * arr[1] * arr[2];

    for (let i = 2; i < arr.length; i++) {
        const current = arr[i];

        highestProductOf3 = maxBigInt(
            highestProductOf3,
            current * highestProductOf2,
            current * lowestProductOf2,
        );

        highestProductOf2 = maxBigInt(
            highestProductOf2,
            current * highest,
            current * lowest,
        );

        lowestProductOf2 = minBigInt(
            lowestProductOf2,
            current * highest,
            current * lowest,
        );

        highest = maxBigInt(highest, current);
        lowest = minBigInt(lowest, current);
    }
    if (highestProductOf3 === 0) {
        console.log(0);
        return;
    }
    console.log(`${highestProductOf3}`);
}
