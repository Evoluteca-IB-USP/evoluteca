import { Plot, colourChannel, mmToPx } from "../observable-plot.js";
import { layer } from "../layer.js";

function draw({ data, mapping, params }, { theme }) {
  return Plot.line(data, {
    x: mapping.x,
    y: mapping.y,
    z: mapping.group,
    stroke: colourChannel(mapping.colour, data) ?? theme.palette[0],
    strokeOpacity: params.alpha,
    strokeWidth: mmToPx(params.linewidth),
  });
}

export const geom_line = (...args) => layer("line", draw, args);
