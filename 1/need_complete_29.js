// function TreeNode(val, children = [], parent = null) {
//     this.val = val;
//     this.parent = parent;
//     this.children = children;

//     this.addChildren = (x) => {
//         const node = new TreeNode(x, [], this);
//         this.children.push(node);
//         return node;
//     };

//     this.log = () => {
//         if (this.children && this.children.length > 0) {
//             console.log(
//                 "  ".repeat(Math.floor(this.children.length / 2)) +
//                     JSON.stringify(this.val),
//             );
//             console.log(
//                 this.children.map((x) => JSON.stringify(x.val)).join("  "),
//             );
//             if (this.children.find((x) => x.children.length !== 0)) {
//                 console.log("...");
//             }
//         } else {
//             console.log(JSON.stringify(this.val));
//         }
//     };
// }

function dfs(node, id, sum = 0) {
    return node.children.forEach((child) => {
        if (child.id === id) {
            return sum + child.weight;
        }
    });
}

// буду считать, что в edges первый элемент - родитель, второй - ребенок
// айди корня = 0
function solve(n, edges, queries) {
    const nodes = {
        0: { id: 0, val: 0, children: [] },
    };

    for (const [id1, id2, weight] of edges) {
        const node2 = { id: id2, val: weight, children: [] };
        nodes[id2] = node2;
        nodes[id1].children.push(node2);
    }

    for (const [id1, id2] of queries) {
    }
}

//     0
//  1  2  3
// 4 5
solve(6, [
    [0, 1, 1],
    [0, 2, 2],
    [0, 3, 3],
    [1, 4, 4],
    [1, 5, 5],
]);
