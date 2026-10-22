export function labs(labels) {
  return {
    ggplot_add(plot) {
      Object.assign(plot.labels, labels);
    },
  };
}
