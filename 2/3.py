import sys


# дерево Фенвика
def solve() -> None:
    data = sys.stdin.buffer.read().split()
    it = iter(data)
    n = int(next(it))
    k = int(next(it))

    bit = [0] * (n + 2)
    arr = [0] * (n + 1)

    def bit_add(idx: int, delta: int) -> None:
        while idx <= n:
            bit[idx] += delta
            idx += idx & -idx

    def bit_sum(idx: int) -> int:
        s = 0
        while idx > 0:
            s += bit[idx]
            idx -= idx & -idx
        return s

    out_lines = []
    for _ in range(k):
        typ = next(it).decode()
        if typ == "A":
            i = int(next(it))
            x = int(next(it))
            delta = x - arr[i]
            if delta != 0:
                bit_add(i, delta)
                arr[i] = x
        else:
            l = int(next(it))
            r = int(next(it))
            res = bit_sum(r) - bit_sum(l - 1)
            out_lines.append(str(res))

    sys.stdout.write("\n".join(out_lines))


if __name__ == "__main__":
    solve()
