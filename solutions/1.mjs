import { readFile } from 'node:fs/promises';

const text = await readFile('../inputs/input1.txt', 'utf8');

const getOccurrences = list => {
    const occurrences = {};
    for (const item of list) {
        if (Object.hasOwn(occurrences, item)) {
            occurrences[item] += 1;
        } else {
            occurrences[item] = 1;
        }
    }
    return occurrences;
}

const getTopOccurrences = (occurrences, n) => {
    return Object.entries(occurrences)
        .sort((a, b) => b[1] - a[1])
        .slice(0, n)
        .map(entry => entry[0]);
}

const getLowOccurrences = (occurrences, n) => {
    return Object.entries(occurrences)
        .sort((a, b) => a[1] - b[1])
        .slice(0, n)
        .map(entry => entry[0]);
}

const occurrences = getOccurrences(text.split('\n').slice(0, -1));
const topOccurrences = getTopOccurrences(occurrences, 3);
console.log(topOccurrences)
const topProduct = topOccurrences.reduce((acc, curr) => acc * parseInt(curr), 1);
console.log(topProduct)
const lowOccurrences = getLowOccurrences(occurrences, 3);
console.log(lowOccurrences)
const lowProduct = lowOccurrences.reduce((acc, curr) => acc * parseInt(curr), 1);
console.log(lowProduct)
