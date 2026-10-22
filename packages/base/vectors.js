export function c(...values) {
  return values.flat();
}

export function seq(from, to, by) {
  const step = by ?? (to >= from ? 1 : -1);
  if (step === 0 || (to - from) / step < 0) {
    throw new Error(`seq: com by = ${step} não se chega de ${from} a ${to}.`);
  }
  const n = Math.floor((to - from) / step + 1e-10);
  return Array.from({ length: n + 1 }, (_, i) => from + i * step);
}

export function seq_len(length) {
  return Array.from({ length }, (_, i) => i + 1);
}
