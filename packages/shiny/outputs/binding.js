// output.nome = renderPlot(...) liga o desenho ao plotOutput("nome") da ui.
export function collectOutputs(root) {
  const elements = new Map();
  for (const element of root.querySelectorAll("[data-output-id]")) {
    elements.set(element.dataset.outputId, element);
  }

  return new Proxy({}, {
    set(_, name, renderer) {
      if (!elements.has(name)) {
        throw new Error(`Não existe o output "${name}" na ui. Os outputs são: ${[...elements.keys()].join(", ")}.`);
      }
      renderer(elements.get(name));
      return true;
    },
  });
}
