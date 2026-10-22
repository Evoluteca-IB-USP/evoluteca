import * as nmath from "../external-packages/libRmath/libRmath.esm.js";

const recycle = (arg, i) => (Array.isArray(arg) ? arg[i % arg.length] : arg);

// rxxx(n, ...): n é quantos sorteios; com n = 1 devolve o número, não uma lista.
function drawN(name, drawOne) {
  return (n, ...args) => {
    if (!Number.isInteger(n) || n < 0) {
      throw new Error(`${name}: o primeiro argumento é quantos valores sortear, e veio ${n}.`);
    }
    if (n === 1) return drawOne(...args.map((arg) => recycle(arg, 0)));
    return Array.from({ length: n }, (_, i) => drawOne(...args.map((arg) => recycle(arg, i))));
  };
}

export const rbinom = drawN("rbinom", (size, prob) => nmath.rbinomOne(size, prob));
