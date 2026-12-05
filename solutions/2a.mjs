import { readFile } from 'node:fs/promises';

const program = await readFile('../inputs/input2.txt', 'utf8');
const programSteps = program.split("");

let points = ["r", "o", "y", "g", "b", "v"];
let steps = 0;

for (const step of programSteps) {
    const pointIndex = points.indexOf(step);
    if (pointIndex === 0) {
        steps += points.length;
    } else {
        steps += pointIndex;
        points.push(...points.splice(0, pointIndex));
    }
}

console.log(steps)
