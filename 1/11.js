function solve(k, arr) {
    let l = 0;
    let r = arr.length - 1;

    while (r - l > 1) {
        const m = l + Math.floor((r - l) / 2);
        if (arr[m] >= arr[l]) {
            l = m;
        } else {
            r = m;
        }
    }

    const indent = r;
    const convert = (pos) => {
        pos += indent;
        if (pos > arr.length - 1) {
            return pos - arr.length;
        }
        return pos;
    };
    console.log(convert(arr.length));
    l = 0;
    r = arr.length - 1;
    while (r - l > 1) {
        const m = l + Math.floor((r - l) / 2);
        if (arr[convert(m)] <= k) {
            l = m;
        } else {
            r = m;
        }
    }
    console.log(convert(l));
}
solve(5, [19, 21, 100, 101, 1, 4, 5, 7, 12]);
