function limits(aesthetic, min, max) {
  return {
    ggplot_add(plot) {
      plot.scales[aesthetic] = { ...plot.scales[aesthetic], limits: [min, max] };
    },
  };
}

export const xlim = (min, max) => limits("x", min, max);
export const ylim = (min, max) => limits("y", min, max);
