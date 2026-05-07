import sys
from array import array


# бинарный поиск по ответу
def main():
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    it = iter(data)

    n = int(next(it))
    pages = [int(next(it)) for _ in range(n)]
    k = int(next(it))

    def check(x):
        parts = 1
        cur = 0
        for v in pages:
            if cur + v > x:
                parts += 1
                cur = v
                if parts > k:
                    return False
            else:
                cur += v
        return parts <= k

    l = max(pages)
    r = sum(pages)
    while l < r:
        mid = (l + r) // 2
        if check(mid):
            r = mid
        else:
            l = mid + 1

    print(l)


if __name__ == "__main__":
    main()
