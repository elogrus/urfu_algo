import sys
import heapq
import math

goodEnds = set(
    [0, 1, 4, 9, 16, 21, 24, 25, 29, 36, 41, 44, 49, 56, 61, 64, 69, 76, 81, 84, 89, 96]
)


def count_trailing_zeros(s: str) -> int:
    return len(s) - len(s.rstrip("0"))


def solve() -> None:
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    it = iter(data)
    N = int(next(it))
    ARR = [int(next(it)) for _ in range(N)]

    for i, num in enumerate(ARR):
        if num == 0:
            print(i + 1)
            continue

        strNum = str(num)
        if not (num % 100 in goodEnds):
            continue

        if count_trailing_zeros(strNum) % 2 != 0:
            continue

        root = math.isqrt(num)
        if root * root != num:
            continue

        print(i + 1)


if __name__ == "__main__":
    solve()
