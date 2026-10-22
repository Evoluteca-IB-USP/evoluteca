import { Aes } from "./aes.js";
import { render } from "./render.js";

// Cada peça (geom_*, labs, xlim...) sabe se acrescentar ao gráfico com ggplot_add(plot),
// como o ggplot_add() do R. Peça nova não muda este arquivo.
class GGPlot {
  constructor(data, mapping) {
    this.data = data;
    this.mapping = mapping;
    this.layers = [];
    this.labels = {};
    this.scales = {};
  }

  add(component) {
    if (typeof component?.ggplot_add !== "function") {
      throw new Error("ggplot: depois dos dados e do aes() só entram peças do ggplot2, como geom_*(), labs() e xlim().");
    }
    component.ggplot_add(this);
    return this;
  }

  render(size) {
    return render(this, size);
  }
}

// ggplot(data, aes(...), geom_line(), labs(), ...): os "+" do R viram argumentos.
export function ggplot(data, ...components) {
  const mapping = components[0] instanceof Aes ? components.shift() : new Aes({});
  const plot = new GGPlot(data, mapping);
  for (const component of components) plot.add(component);
  return plot;
}
