import { div } from "../../htmltools/index.js";

export function fluidPage(...content) {
  return div({ class: "container-fluid" }, ...content);
}

export function fluidRow(...content) {
  return div({ class: "grid-row" }, ...content);
}

// width conta em doze colunas, como no Bootstrap.
export function column(width, ...content) {
  return div({ class: "grid-column", style: `--width: ${width}` }, ...content);
}

export function wellPanel(...content) {
  return div({ class: "panel" }, ...content);
}
