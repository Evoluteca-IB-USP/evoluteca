export class Aes {
  constructor(mapping) {
    Object.assign(this, mapping);
  }
}

// aes(x, y, { group, colour }): x e y por posição, o resto com nome, como no R.
export function aes(...args) {
  const mapping = {};
  const positional = ["x", "y"];
  for (const arg of args) {
    if (arg !== null && typeof arg === "object") Object.assign(mapping, arg);
    else mapping[positional.shift()] = arg;
  }
  if ("color" in mapping) {
    mapping.colour = mapping.color;
    delete mapping.color;
  }
  return new Aes(mapping);
}
