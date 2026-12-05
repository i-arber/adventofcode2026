import { readFile } from 'node:fs/promises';

const input = await readFile('../inputs/input3.txt', 'utf8');

const grid = input.split('\n').map(row => row.split(''));

let squareCount = 0;
const treeIndices = [];

for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
        if (grid[i][j] === '#') {
            treeIndices.push([i, j]);
        }
    }
}

for (let i = 0; i < treeIndices.length; i++) {
    for (let j = i + 1; j < treeIndices.length; j++) {
        const rowDiff = treeIndices[j][0] - treeIndices[i][0];
        const colDiff = treeIndices[j][1] - treeIndices[i][1];
        if (
            colDiff > 0 &&
            grid[treeIndices[i][0] + colDiff]?.[treeIndices[i][1] - rowDiff] === "#" &&
            grid[treeIndices[j][0] + colDiff]?.[treeIndices[j][1] - rowDiff] === "#"
        ) {
            squareCount += 1;
        }
    }
}

console.log(squareCount);
