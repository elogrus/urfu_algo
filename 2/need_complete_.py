import sys


# массив суффиксов
def solve() -> None:
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    it = iter(data)
    s = next(it)

    # вообще нужно хранить индексы начал суффиксов,
    # но len(s) <= 50, поэтому и так норм
    suffix_arr = []
    for i in range(len(s)):
        suffix_arr.append(s[i:])

    suffix_arr.sort()

    # b
    # ba
    # bab
    # bb
    # bbb

    count_arr = [None] * len(suffix_arr)
    count_arr[-1] = 1
    for i in range(len(suffix_arr) - 2, -1, -1):
        if suffix_arr[i + 1].startswith(suffix_arr[i]):
            count_arr[i] = count_arr[i + 1] + 1
        else:
            count_arr[i] = 1

    max = 0
    maxI = -1
    for i, count in enumerate(count_arr):
        if max < count:
            max = count
            maxI = i
        if max == count and len(suffix_arr[i]) > len(suffix_arr[maxI]):
            max = count
            maxI = i

    # print(suffix_arr)
    # print(count_arr)
    print(suffix_arr[maxI].decode())


if __name__ == "__main__":
    solve()
