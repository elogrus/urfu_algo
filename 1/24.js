class MinQueue {
    #in = []; // стек входящих элементов (in[i] = [value, minSoFar])
    #out = []; // стек исходящих элементов

    push(x) {
        const min =
            this.#in.length === 0
                ? x
                : Math.min(x, this.#in[this.#in.length - 1][1]);
        this.#in.push([x, min]);
    }

    pop() {
        if (this.#out.length === 0) {
            while (this.#in.length) {
                const [val, _] = this.#in.pop();
                const min =
                    this.#out.length === 0
                        ? val
                        : Math.min(val, this.#out[this.#out.length - 1][1]);
                this.#out.push([val, min]);
            }
        }
        this.#out.pop();
    }

    get_min() {
        const minIn = this.#in.length
            ? this.#in[this.#in.length - 1][1]
            : Infinity;
        const minOut = this.#out.length
            ? this.#out[this.#out.length - 1][1]
            : Infinity;
        return Math.min(minIn, minOut);
    }
}

const queue = new MinQueue();

const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false,
});

let lineNumber = 0;
let n = 0;
rl.on("line", (line) => {
    const input = line.trim();
    if (lineNumber === 0) {
        n = +input;
    } else {
        switch (input[0]) {
            case "+":
                const x = Number(input.slice(2));
                queue.push(x);
                break;
            case "-":
                queue.pop();
                break;
            default:
                console.log(queue.get_min());
                break;
        }
    }
    lineNumber++;
    if (lineNumber > n) rl.close();
});
