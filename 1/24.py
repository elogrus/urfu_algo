import sys


def main():
    data = sys.stdin.buffer.read().split()
    if not data:
        return

    n = int(data[0])
    in_stack = []  # [[val, min], ...]
    out_stack = []  # [[val, min], ...]

    out_lines = []
    idx = 1  # текущая позиция в data

    for _ in range(n):
        cmd = data[idx]
        idx += 1
        if cmd == b"+":
            x = int(data[idx])
            idx += 1
            # push
            if in_stack:
                # берём последний минимум
                last_min = in_stack[-1][1]
                cur_min = x if x < last_min else last_min
            else:
                cur_min = x
            in_stack.append([x, cur_min])
        elif cmd == b"-":
            # pop
            if not out_stack:
                # перекладываем in -> out, пересчитывая минимумы
                while in_stack:
                    val, _ = in_stack.pop()
                    if out_stack:
                        # текущий минимум out_stack[-1][1]
                        last_min = out_stack[-1][1]
                        new_min = val if val < last_min else last_min
                    else:
                        new_min = val
                    out_stack.append([val, new_min])
            out_stack.pop()
        else:  # '?'
            # get_min
            min_in = in_stack[-1][1] if in_stack else 10**18
            min_out = out_stack[-1][1] if out_stack else 10**18
            out_lines.append(str(min_in if min_in < min_out else min_out))

    sys.stdout.write("\n".join(out_lines))


if __name__ == "__main__":
    main()
