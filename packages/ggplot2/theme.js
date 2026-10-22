// Todo valor visual vem de site/theme/plot.css; nenhum é escrito aqui.
export function readTheme() {
  const style = getComputedStyle(document.documentElement);
  const read = (name) => style.getPropertyValue(name).trim();
  const required = (name) => {
    const value = read(name);
    if (value === "") throw new Error(`Falta a variável ${name} em site/theme/.`);
    return value;
  };

  const palette = [];
  for (let i = 1; read(`--plot-color-${i}`) !== ""; i++) palette.push(read(`--plot-color-${i}`));

  return {
    fontFamily: required("--font-family"),
    fontSize: required("--plot-font-size"),
    axisColor: required("--plot-axis-color"),
    gridColor: required("--plot-grid-color"),
    height: parseFloat(required("--plot-height")),
    marginLeft: parseFloat(required("--plot-margin-left")),
    marginBottom: parseFloat(required("--plot-margin-bottom")),
    palette,
  };
}
