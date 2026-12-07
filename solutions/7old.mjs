/**
 * @file This was my first attempt at solving AoC day 7. This only solves
 * SHOVEL but not X. This is because unlike SHOVEL, X cannot actually be
 * traced back to a known coordinate. I'll admit I didn't come up with the
 * idea to use z3 myself, but it's a good learning opportunity nonetheless.
 */

import {readFile} from 'node:fs/promises';

const input = await readFile('../inputs/input7.txt', 'utf8');

const instructions = input.split("\n");

const pointMap = new Map();
const fromRelationships = new Map();
const betweenRelationships = new Map();

const determineRelationship = (pointLabel) => {
    const instruction = instructions.find(ins => ins.split(" ")[0] === pointLabel);

    if (instruction) {
        const insParts = instruction.split(" ");

        if (insParts.length === 4) { // it's a point declaration
            pointMap.set(insParts[0], insParts[3].split(","));
        } else if (insParts.length === 5) { // it's a from relationship
            fromRelationships.set(insParts[4], {
                vector: insParts[2].split(","),
                destination: insParts[0],
            });
            if (!pointMap.has(insParts[4])) {
                determineRelationship(insParts[4])
            }
        } else if (insParts.length === 6) { // it's a between relationship
            betweenRelationships.set(insParts[0], [insParts[3], insParts[5]]);
            if (!pointMap.has(insParts[3]) && !betweenRelationships.has(insParts[3])) {
                determineRelationship(insParts[3])
            }
            if (!pointMap.has(insParts[5]) && !betweenRelationships.has(insParts[5])) {
                determineRelationship(insParts[5])
            }
        }
    } else {
        console.log(pointLabel)
        const instruction = instructions.find(ins => ins.split(" ").at(-1) === pointLabel);
        console.log(instruction);
        if (instruction) {
            console.log(instruction)
            console.log(instruction.split(" ")[0])
            determineRelationship(instruction.split(" ")[0]);
        }
    }
}

determineRelationship("SHOVEL");

while (fromRelationships.size > 0 || betweenRelationships.size > 0) {
    for (const [origin, ins] of fromRelationships.entries()) {
        if (pointMap.has(origin)) {
            const coords = [
                (ins.vector[0].startsWith("+")
                    ? parseInt(pointMap.get(origin)[0]) + parseInt(ins.vector[0].slice(1))
                    : parseInt(pointMap.get(origin)[0]) - parseInt(ins.vector[0].slice(1)))
                    .toString(),
                (ins.vector[1].startsWith("+")
                    ? parseInt(pointMap.get(origin)[1]) + parseInt(ins.vector[1].slice(1))
                    : parseInt(pointMap.get(origin)[1]) - parseInt(ins.vector[1].slice(1)))
                    .toString(),
            ]
            pointMap.set(ins.destination, coords);
            fromRelationships.delete(origin);
        }
    }
    for (const [destination, [b1, b2]] of betweenRelationships.entries()) {
        if (pointMap.has(b1) && pointMap.has(b2)) {
            const [b1x, b1y] = pointMap.get(b1).map(n => parseInt(n));
            const [b2x, b2y] = pointMap.get(b2).map(n => parseInt(n));
            const result = [
                (b1x + (b2x - b1x) / 2).toString(),
                (b1y + (b2y - b1y) / 2).toString(),
            ]
            pointMap.set(destination, result);
            betweenRelationships.delete(destination);
        }
    }
}

console.log(pointMap.get("SHOVEL"));
