function solve(N, K) {
    if (K > N) {
        console.log(0);
        return;
    }

    const colUsed = new Array(N).fill(false);
    const diag1Used = new Array(2 * N - 1).fill(false);
    const diag2Used = new Array(2 * N - 1).fill(false);
    const board = Array.from({ length: N }, () => new Array(N).fill(false));

    const knightMoves = [
        [2, 1],
        [2, -1],
        [-2, 1],
        [-2, -1],
        [1, 2],
        [1, -2],
        [-1, 2],
        [-1, -2],
    ];

    let total = 0;

    function dfs(row, placed) {
        if (row === N) {
            if (placed === K) total++;
            return;
        }
        if (placed > K) return;
        if (placed + (N - row) < K) return;

        // пробуем поставить на следующую строку
        dfs(row + 1, placed);

        // пробуем поставить в этой строке
        if (placed < K) {
            for (let col = 0; col < N; col++) {
                if (colUsed[col]) continue;

                const d1 = row - col + N - 1;
                const d2 = row + col;
                if (diag1Used[d1] || diag2Used[d2]) continue;

                // чек ходов конем
                let knightConflict = false;
                for (const [dr, dc] of knightMoves) {
                    const nr = row + dr;
                    const nc = col + dc;
                    if (
                        nr >= 0 &&
                        nr < N &&
                        nc >= 0 &&
                        nc < N &&
                        board[nr][nc]
                    ) {
                        knightConflict = true;
                        break;
                    }
                }
                if (knightConflict) continue;

                // ставим фигуру
                colUsed[col] = true;
                diag1Used[d1] = true;
                diag2Used[d2] = true;
                board[row][col] = true;

                dfs(row + 1, placed + 1);

                // бектрек
                board[row][col] = false;
                diag2Used[d2] = false;
                diag1Used[d1] = false;
                colUsed[col] = false;
            }
        }
    }

    dfs(0, 0);
    console.log(total);
}

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false,
});

let n = 0;
let k = 0;

rl.on("line", (line) => {
    const input = line.trim();
    n = +input.split(" ")[0];
    k = +input.split(" ")[1];
    rl.close();
}).on("close", () => {
    solve(n, k);
});
