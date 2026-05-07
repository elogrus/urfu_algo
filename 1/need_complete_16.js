function solve(n, k, m, l) {
    let freq = { [k % l]: 1 };

    let last = k;
    for (let i = 1; i < n; i++) {
        last = (last * m) % l;
        if (last in freq) {
            freq[last] += 1;
        } else {
            freq[last] = 1;
        }
    }

    const keys = Object.keys(freq).sort((a, b) => a - b);
    let pos = 0;
    let sum = 0;
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const count = freq[key];
        // 0 0 0 1 1 1 1
        // console.log("plus", key * Math.ceil((count - (pos % 2)) / 2));
        sum += key * Math.ceil((count - (pos % 2)) / 2);
        // console.log("sum", sum);
        if (isNaN(sum)) {
            break;
        }
        pos += count;
    }

    console.log(sum % l);
}

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.on("line", (line) => {
    const input = line.trim();
    const [n, k, m, l] = input.split(" ").map(Number);
    solve(n, k, m, l);
    rl.close();
});
