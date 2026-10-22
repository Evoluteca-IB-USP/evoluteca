import { Plot, isColumn } from "./observable-plot.js";
import { readTheme } from "./theme.js";

function axis(label, domain) {
  return { label, domain, labelAnchor: "center", labelArrow: "none" };
}

// A legenda segue a ordem das camadas quando toda cor é um rótulo fixo.
function colourScale(colours, palette) {
  if (colours.length === 0) return undefined;
  const fixed = colours.every((colour) => !colour.column);
  return { legend: true, range: palette, domain: fixed ? colours.map((colour) => colour.value) : undefined };
}

export function render(plot, { width }) {
  const theme = readTheme();
  const marks = [Plot.gridY({ stroke: theme.gridColor })];
  const colours = [];

  for (const layer of plot.layers) {
    const data = layer.data ?? plot.data;
    if (!Array.isArray(data)) {
      throw new Error(`geom_${layer.geom}: faltam os dados; passe-os em ggplot(dados, ...) ou na camada.`);
    }
    const mapping = { ...plot.mapping, ...layer.mapping };
    if (mapping.colour !== undefined) {
      colours.push({ value: mapping.colour, column: isColumn(mapping.colour, data) });
    }
    marks.push(layer.draw({ data, mapping, params: layer.params }, { theme, scales: plot.scales }));
  }

  const mapping = { ...plot.mapping, ...plot.layers[0]?.mapping };
  const { title, subtitle, caption, x, y } = plot.labels;

  return Plot.plot({
    width,
    height: theme.height,
    marginLeft: theme.marginLeft,
    marginBottom: theme.marginBottom,
    title,
    subtitle,
    caption,
    style: {
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSize,
      color: theme.axisColor,
      background: "transparent",
      overflow: "visible",
    },
    x: axis(x ?? mapping.x, plot.scales.x?.limits),
    y: axis(y ?? mapping.y ?? "count", plot.scales.y?.limits),
    color: colourScale(colours, theme.palette),
    marks,
  });
}
