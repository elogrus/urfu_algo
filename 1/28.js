function solve(arr) {
    const result = {
        round: 0,
        figure: 0,
        oneLine: 0,
        literals: 0,
    };
    let roundOpened = false;
    let figureOpened = false;
    let literalOpened = false;
    outer: for (const line of arr) {
        for (let i = 0; i < line.length; i++) {
            if (literalOpened) {
                if (line[i] === "'") {
                    literalOpened = false;
                }
                continue;
            }
            if (roundOpened) {
                if (i > 0 && line[i - 1] === "*" && line[i] === ")") {
                    roundOpened = false;
                }
                continue;
            }

            if (figureOpened) {
                if (line[i] === "}") {
                    figureOpened = false;
                }
                continue;
            }

            if (i > 0 && line[i - 1] === "/" && line[i] === "/") {
                result.oneLine += 1;
                continue outer;
            }

            if (line[i] === "'") {
                result.literals += 1;
                literalOpened = true;
                continue;
            }

            if (i > 0 && line[i - 1] === "(" && line[i] === "*") {
                result.round += 1;
                roundOpened = true;
                continue;
            }

            if (line[i] === "{") {
                result.figure += 1;
                figureOpened = true;
                continue;
            }
        }
    }
    console.log(result.round, result.figure, result.oneLine, result.literals);
}

const arr = [
    "program test;",
    "(*just for testing *)",
    "var",
    "(* variables",
    "note that",
    "// here is not comment",
    "and (* here is",
    "not a begin of",
    "another comment",
    "*)",
    "x: integer; (* *)",
    "begin",
    "write('(*is not comment//');",
    "write(' and (*here*) '",
    ",x // y);",
    "End. // It is comment",
];
solve(arr);
