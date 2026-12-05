import { readFile } from 'node:fs/promises';

const input = await readFile('../inputs/input3.txt', 'utf8');

const grid = input.split('\n').map(row => row.split(''));

let squareCount = 0;

for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
        if (grid[i][j] === '#') {
            for (let k = j + 1; k < grid[i].length; k++) {
                if (
                    grid[i][k] === '#' &&
                    grid[i + j - k]?.[j] === '#' &&
                    grid[i + j - k]?.[k] === '#'
                ) {
                    squareCount++;
                }
            }
        }
    }
}

console.log(squareCount);
