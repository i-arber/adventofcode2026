import { readFile } from 'node:fs/promises';

const input = await readFile('../inputs/input5.txt', 'utf8');

const s = input.split(" ");

const buttons = s.map(button => {
    const ins = button.slice(1, -1);
    if (ins.includes("oct")) {
        return (n) => parseInt(n.toString(8));
    } else if (ins.includes("->")) {
        const transform = ins.split("->");
        return (n) => parseInt(n.toString().replaceAll(transform[0], transform[1]));
    } else if (ins.includes("*")) {
        return (n) => n * parseInt(ins.slice(1));
    } else if (ins.includes("/")) {
        return (n) => Math.floor(n / parseInt(ins.slice(1)));
    } else if (ins.includes("bksp")) {
        return (n) => {
            if (n.toString().length <= 1) return 0;
            return parseInt(n.toString().slice(0, -1));
        }
    } else {
        return (n) => {
            if (n === 0) return parseInt(ins);
            return parseInt(`${n.toString()}${ins}`);
        }
    }
});

buttons.push((n) => n);

const results = new Set();

for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
        for (let k = 0; k < buttons.length; k++) {
            results.add(buttons[k](buttons[j](buttons[i](0))));
        }
    }
}

console.log(results.values().reduce((a, b) => a + b, 0));

for (const value of results.values()) {
    for (const op of buttons) {
        const result = op(value);
        if (result.toString().length <= 4) {
            results.add(result);
        }
    }
}

console.log(results.values().reduce((a, b) => a + b, 0));
