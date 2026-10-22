import { Aes } from "./aes.js";

// geom_*(aes(...), { data, alpha, ... }): o mapeamento por posição, o resto com nome.
// Cada arquivo em geoms/ cria o seu geom_* com layer(), passando como a camada se desenha.
export function layer(geom, draw, args) {
  const spec = {
    geom,
    draw,
    mapping: null,
    data: null,
    params: {},
    ggplot_add(plot) {
      plot.layers.push(this);
    },
  };
  for (const arg of args) {
    if (arg instanceof Aes) spec.mapping = arg;
    else if (Array.isArray(arg)) spec.data = arg;
    else if (arg !== null && typeof arg === "object") {
      const { data, mapping, ...params } = arg;
      if (data) spec.data = data;
      if (mapping) spec.mapping = mapping;
      Object.assign(spec.params, params);
    }
  }
  return spec;
}
