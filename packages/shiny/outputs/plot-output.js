import { tag } from "../../htmltools/index.js";
import { observeOutput, showOutput } from "./output.js";

export function plotOutput(outputId) {
  return tag("div", { class: "plot-area", "data-output-id": outputId });
}

// expr() devolve um gráfico com render({ width }); o desenho refaz quando a largura muda.
export function renderPlot(expr) {
  return (element) => {
    let plot = null;

    observeOutput(element, () => {
      plot = expr();
      if (typeof plot?.render !== "function") {
        throw new Error("renderPlot precisa devolver um gráfico, como o de ggplot().");
      }
      return plot.render({ width: element.clientWidth });
    });

    let width = element.clientWidth;
    new ResizeObserver(() => {
      if (plot && element.clientWidth !== width) {
        width = element.clientWidth;
        showOutput(element, () => plot.render({ width }));
      }
    }).observe(element);
  };
}
