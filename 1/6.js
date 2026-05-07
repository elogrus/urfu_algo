function solve(n, m, mod, a_arr, x_arr) {
    const result = [];
    for (const x of x_arr) {
        let sum = 0;
        for (let i = 0; i < a_arr.length; i++) {
            sum += a_arr[i] * x ** (a_arr.length - i - 1);
        }
        result.push(sum % mod);
    }
    console.log(result);
}

solve(2, 5, 10, [1, 5, 4], [0, 1, 2, 3, 4]);
solve(5, 9, 10, [1, 0, 0, 0, 0, 0], [1, 2, 3, 4, 5, 6, 7, 8, 9]);
