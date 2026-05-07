import sys


class HashTable:
    """
    Хеш-таблица
    для разрешения коллизий использовал метод цепочек
    """

    def __init__(self, capacity=100000):
        self._capacity = capacity
        self._store = [[] for _ in range(capacity)]  # (key, value, link)

    def _hash(self, key: int) -> int:
        # print("_hash", key, key % self._capacity)
        return key % self._capacity

    def log(self):
        print(self._store, len(self._store))

    def put(self, key: int, value: int) -> int | None:
        index = self._hash(key)
        # []
        # [0,1,link] -> [10,1, link] -> []
        prev = self._store[index]
        if len(prev) == 0:
            self._store[index] = [key, value, []]
            return
        if prev[0] == key:
            self._store[index][1] = value
            return

        while len(prev[2]) != 0 and prev[2][0] != key:
            prev = prev[2]

        if len(prev[2]) == 0:
            prev[2] = [key, value, []]
        else:
            prev[2][1] = value

    def get(self, key: int) -> int | None:
        index = self._hash(key)
        item = self._store[index]
        while len(item) != 0 and item[0] != key:
            item = item[2]

        if len(item) == 0:
            return None
        return item[1]

    def delete(self, key: int) -> int | None:
        index = self._hash(key)
        prev = self._store[index]
        if len(prev) == 0:
            return None
        if prev[0] == key:
            deleted_elem = self._store[index][1]
            self._store[index] = self._store[index][2]
            return deleted_elem

        while len(prev[2]) != 0 and prev[2][0] != key:
            prev = prev[2]

        if len(prev[2]) == 0:
            return None

        deleted_item = prev[2][1]
        prev[2] = prev[2][2]
        return deleted_item


def solve() -> None:
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    it = iter(data)
    n = int(next(it))
    ht = HashTable()
    for _ in range(n):
        cmd = next(it).decode()
        if cmd == "get":
            key = int(next(it))
            print(ht.get(key))
        elif cmd == "put":
            key = int(next(it))
            value = int(next(it))
            ht.put(key, value)
        elif cmd == "delete":
            key = int(next(it))
            print(ht.delete(key))


if __name__ == "__main__":
    solve()
