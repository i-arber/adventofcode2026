import { readFile } from 'node:fs/promises';

const program = await readFile('../inputs/input2.txt', 'utf8');
const programSteps = program.split("");

const pointsQueue = ["r", "v", "b", "g", "y", "o"];
const pointsCount = Object.fromEntries(pointsQueue.map(element => [element, 0]));

for (const step of programSteps) {
    pointsCount[step] += 1;
}

let steps = 0;

for (const current of pointsQueue) {
    if (pointsCount[current] !== 0) {
        steps += pointsCount[current] * 6 - 1;
    }
}

console.log(steps)
