import {readFile} from 'node:fs/promises';
import {init} from "z3-solver";

const input = await readFile('../inputs/input7.txt', 'utf8');
const instructions = input.split("\n");

const {Context} = await init();
const {Solver, Real} = new Context('main');

const solver = new Solver();

const variables = new Map();

const getVariable = name => {
    if (!variables.has(name)) {
        variables.set(name, {
            x: Real.const(`${name}_x`),
            y: Real.const(`${name}_y`),
        });
    }

    return variables.get(name);
};

for (const instruction of instructions) {
    const insParts = instruction.split(" ");

    if (insParts.length === 4) { // it's a point declaration
        const a = getVariable(insParts[0]);
        const coords = insParts[3].split(",");

        solver.add(a.x.eq(Number(coords[0])));
        solver.add(a.y.eq(Number(coords[1])));
    } else if (insParts.length === 5) { // it's a from relationship
        const b = getVariable(insParts[0]);
        const origin = getVariable(insParts[4]);
        const deltas = insParts[2].split(",");

        solver.add(b.x.sub(origin.x).eq(Number(deltas[0])));
        solver.add(b.y.sub(origin.y).eq(Number(deltas[1])));
    } else if (insParts.length === 6) { // it's a between relationship
        const c = getVariable(insParts[0]);
        const a = getVariable(insParts[3]);
        const b = getVariable(insParts[5]);

        solver.add(c.x.mul(2).eq(a.x.add(b.x)));
        solver.add(c.y.mul(2).eq(a.y.add(b.y)));
    }
}

const result = await solver.check();

if (result === 'sat') {
    const model = solver.model();

    const shovel = getVariable("SHOVEL");
    const x = getVariable("X");

    console.log({
        SHOVEL: [
            model.eval(shovel.x).toString(),
            model.eval(shovel.y).toString(),
        ],
        X: [
            model.eval(x.x).toString(),
            model.eval(x.y).toString(),
        ]
    });
}
