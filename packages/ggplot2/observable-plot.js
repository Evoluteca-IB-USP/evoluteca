/* Carrega o d3 e o Observable Plot, que desenham por baixo do ggplot2, e traduz termos de um para o outro. */

import "../external-packages/d3/d3.min.js";
import "../external-packages/observable-plot/plot.umd.min.js";

export const Plot = globalThis.Plot;

// Um texto que é coluna dos dados vira canal; qualquer outro é um rótulo fixo,
// que entra na legenda como no R.
export function isColumn(name, data) {
  return data.length > 0 && name in data[0];
}

export function colourChannel(colour, data) {
  if (colour === undefined) return undefined;
  return isColumn(colour, data) ? colour : () => colour;
}

// linewidth do ggplot2 é em milímetros.
export function mmToPx(mm) {
  return mm === undefined ? undefined : (mm * 96) / 25.4;
}
