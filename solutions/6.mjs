import { readFile } from 'node:fs/promises';

const input = await readFile('../inputs/input6.txt', 'utf8');

const connectionInstructions = input.split("\n");

const connectionRefs = {};

const createRefKey = (object, refKey) => {
    if (!Object.hasOwn(object, refKey)) {
        object[refKey] = {};
    }
}

for (const instruction of connectionInstructions) {
    const [node, connectionList] = instruction.split("-");
    const connections = connectionList.split(",");

    createRefKey(connectionRefs, node);

    for (const connection of connections) {
        createRefKey(connectionRefs, connection);
        createRefKey(connectionRefs[node], connection);
        connectionRefs[connection][node] = connectionRefs[node];
        connectionRefs[node][connection] = connectionRefs[connection]
    }
}

const sideLength = Math.sqrt(Object.keys(connectionRefs).length);
const midPoint = (sideLength - 1) / 2;

const firstCornerKey = Object.keys(connectionRefs).find(nodeKey => {
    return Object.keys(connectionRefs[nodeKey]).length === 2;
});

const grid = Array.from(
    {length: sideLength},
    () => Array(sideLength)
);

grid[0][0] = firstCornerKey;

let lastKey = firstCornerKey;
let currentKey = Object.keys(connectionRefs[lastKey])[0];

grid[0][1] = currentKey;

for (let i = 2; i < sideLength; i++) {
    const key = Object.keys(connectionRefs[currentKey])
        .filter(nodeKey => nodeKey !== lastKey)
        .find(nodeKey => Object.keys(connectionRefs[nodeKey]).length <= 3);

    lastKey = currentKey;
    currentKey = key;
    grid[0][i] = key;
}

for (let i = 1; i < sideLength; i++) {
    const above = grid[i - 1][0];

    const excluded = [
        grid[i - 1][1],
        ...(i > 1 ? [grid[i - 2][0]] : [])
    ];

    grid[i][0] = Object.keys(connectionRefs[above])
        .find(key => !excluded.includes(key));

    for (let j = 1; j < sideLength; j++) {
        const aboveRight = grid[i - 1][j];
        const belowLeft = grid[i][j - 1];
        const aboveLeft = grid[i - 1][j - 1];

        grid[i][j] = Object.keys(connectionRefs[aboveRight])
            .find(key =>
                key !== aboveLeft &&
                Object.hasOwn(connectionRefs[belowLeft], key)
            );
    }
}

console.log(grid[midPoint][midPoint]);

const getGridCoordinates = (key) => {
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            if (grid[i][j] === key) {
                return [i, j];
            }
        }
    }
}

const gridCoordinates = {
    "1": getGridCoordinates("1"),
    "2": getGridCoordinates("2"),
    "3": getGridCoordinates("3"),
    "2026": getGridCoordinates("2026"),
};

const gridTranslations = {
    "1->2": [
        gridCoordinates["2"][0] - gridCoordinates["1"][0],
        gridCoordinates["2"][1] - gridCoordinates["1"][1],
    ],
    "2->3": [
        gridCoordinates["3"][0] - gridCoordinates["2"][0],
        gridCoordinates["3"][1] - gridCoordinates["2"][1],
    ],
    "3->2026": [
        gridCoordinates["2026"][0] - gridCoordinates["3"][0],
        gridCoordinates["2026"][1] - gridCoordinates["3"][1],
    ]
}

const realCoordinates = {
    "1": [47, 30],
    "2": [29, 59],
    "3": [56, 35],
};

const realTranslations = {
    "1->2": [
        realCoordinates["2"][0] - realCoordinates["1"][0],
        realCoordinates["2"][1] - realCoordinates["1"][1],
    ],
    "2->3": [
        realCoordinates["3"][0] - realCoordinates["2"][0],
        realCoordinates["3"][1] - realCoordinates["2"][1],
    ],
}

// okay well I just kinda guessed it to be 43,37
// the output of the above is:
//
// { '1': [ 4, 27 ], '2': [ 33, 9 ], '3': [ 9, 36 ], '2026': [ 11, 23 ] }
// { '1->2': [ 29, -18 ], '2->3': [ -24, 27 ], '3->2026': [ 2, -13 ] }
// { '1': [ 47, 30 ], '2': [ 29, 59 ], '3': [ 56, 35 ] }
// { '1->2': [ -18, 29 ], '2->3': [ 27, -24 ] }
//
// so basically the translations IN THIS CASE are very simple, just need
// to swap the vector direction, which means for 2026 it's simply
// x: 56 - 13 = 43 and y: 35 + 2 = 37
//
// is this in the spirit of AoC... maybe... but anyways this actually can
// be solved mathematically using what's called an "affine transformation":
//          rx = a * gx + b * gy + tx
//          ry = c * gx + d * gy + ty
// I'd imagine there's internet in the north pole for me to find this
// formula online, right?...
