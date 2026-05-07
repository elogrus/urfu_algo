import sys
import heapq


# алгоритм Белади
def solve() -> None:
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    it = iter(data)
    N = int(next(it))
    M = int(next(it))
    R = [int(next(it)) for _ in range(M)]

    # вычисляем следующих вхождений для каждого запроса
    # next[i] – следующее вхождение R[i]
    next_use = [0] * M
    last = {}  # значение: последний встреченный индекс
    for i in range(M - 1, -1, -1):
        val = R[i]
        # запоминаем индекс следующего вхождения, если оно будет
        if val in last:
            next_use[i] = last[val]
        # если не будет ставим большое число
        else:
            next_use[i] = float("inf")
        last[val] = i

    cache = set()
    cur_next = {}  # актуальный следующий индекс для каждого значения в кэше
    heap = []  # max-куча через отрицательные индексы: (-next, значение)
    misses = 0

    for i, val in enumerate(R):
        nxt = next_use[i]  # следующий раз, когда val понадобится после i

        if val in cache:
            cur_next[val] = nxt
            heapq.heappush(heap, (-nxt, val))
        else:
            # делаем запрос на сервер и кешируем результат
            misses += 1
            # если кэш полон, вытесняем элемент с наибольшим индексом следующего вхождения
            if len(cache) == N:
                while True:
                    neg_nxt, v = heapq.heappop(heap)
                    # Проверяем, что запись актуальна
                    if v in cache and cur_next.get(v) == -neg_nxt:
                        cache.remove(v)
                        del cur_next[v]
                        break
            # Добавляем новый элемент
            cache.add(val)
            cur_next[val] = nxt
            heapq.heappush(heap, (-nxt, val))

    print(misses)


if __name__ == "__main__":
    solve()
