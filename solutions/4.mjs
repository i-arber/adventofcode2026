import { readFile } from 'node:fs/promises';

const input = await readFile('../inputs/input4.txt', 'utf8');

const barcodes = input.split('\n');

let totalIns = 0;

const interleave = (array, splits) => {
    const result = Array.from({ length: splits }, () => []);

    for (const [index, element] of array.entries()) {
        result[index % splits].push(element);
    }

    return result;
}

const getBarcodeIns = barcode => {
    const digits = barcode.split("");
    const trimmed = digits.slice(
        digits.findIndex(digit => digit !== "?"),
        digits.findLastIndex(digit => digit !== "?") + 1,
    );
    let ins = 0;
    let solves = false;
    while (!solves) {
        let hasBadChunk = false;
        const chunks = interleave(trimmed, ins + 1);
        for (const chunk of chunks) {
            const uniqueColors = new Set(chunk);
            uniqueColors.delete("?");
            if (uniqueColors.size > 1) {
                hasBadChunk = true;
                break;
            }
        }
        if (!hasBadChunk) {
            solves = true;
        }
        ins++;
    }
    return ins;
}

for (const barcode of barcodes) {
    totalIns += getBarcodeIns(barcode);
}

console.log(totalIns);

const bigBarcode = barcodes.join("");
console.log(getBarcodeIns(bigBarcode));
