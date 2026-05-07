import heapq
import sys


def min_commission(capitals):
    heapq.heapify(capitals)
    total_commission = 0.0

    while len(capitals) > 1:
        a = heapq.heappop(capitals)
        b = heapq.heappop(capitals)

        merged = a + b
        total_commission += 0.01 * merged

        heapq.heappush(capitals, merged)

    return total_commission


def main():
    data = sys.stdin.read().strip().split()
    if not data:
        return

    n = int(data[0])
    capitals = list(map(int, data[1 : 1 + n]))

    commission = min_commission(capitals)

    print(f"{commission:.2f}")


if __name__ == "__main__":
    main()
