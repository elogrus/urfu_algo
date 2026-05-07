const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false,
});

let lineNumber = 0;
let k = 0;
const arr = [];

rl.on("line", (line) => {
    const input = line.trim();
    if (lineNumber === 0) {
        k = parseInt(input);
    } else {
        arr.push(line.split(""));
    }
    lineNumber++;
    if (lineNumber > 4) rl.close();
}).on("close", () => {
    solve(k, arr);
});

function solve(k, table) {
    const hash = {};

    for (const line of table) {
        for (const btn of line) {
            if (btn === ".") continue;
            if (btn in hash) {
                hash[btn] += 1;
            } else {
                hash[btn] = 1;
            }
        }
    }
    let count = 0;
    for (const key in hash) {
        if (hash[key] <= k * 2) count += 1;
    }

    console.log(count);
}
