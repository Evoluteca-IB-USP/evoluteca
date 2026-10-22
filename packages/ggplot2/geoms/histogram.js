import { Plot } from "../observable-plot.js";
import { layer } from "../layer.js";

// Classes como no geom_histogram: binwidth ou bins (30 por padrão), alinhadas em boundary.
function binEdges({ binwidth, bins = 30, boundary }, [low, high]) {
  const width = binwidth ?? (high - low) / bins;
  const start = boundary === undefined ? low : boundary + Math.floor((low - boundary) / width) * width;
  const edges = [];
  for (let edge = start; edge < high; edge += width) edges.push(Number(edge.toFixed(10)));
  edges.push(Number((edges.at(-1) + width).toFixed(10)));
  return edges;
}

function draw({ data, mapping, params }, { theme, scales }) {
  const values = data.map((d) => d[mapping.x]);
  let [low, high] = scales.x?.limits ?? (values.length ? [Math.min(...values), Math.max(...values)] : [0, 1]);
  if (!(high > low)) high = low + (params.binwidth ?? 1);

  return Plot.rectY(
    data,
    Plot.binX(
      { y: "count" },
      {
        x: mapping.x,
        domain: [low, high],
        thresholds: binEdges(params, [low, high]),
        fill: theme.palette[0],
        fillOpacity: params.alpha,
      }
    )
  );
}

export const geom_histogram = (...args) => layer("histogram", draw, args);
