import * as nmath from "../external-packages/libRmath/libRmath.esm.js";

// Sem set.seed(), a semente é sorteada ao carregar, como no R.
nmath.setSeed(Math.floor(Math.random() * 2 ** 31));

export const set = {
  seed(seed) {
    nmath.setSeed(seed);
  },
};
