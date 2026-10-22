import { tag } from "../../htmltools/index.js";

// Todo input: rótulo e, se houver, o valor à vista na primeira linha; o controle embaixo.
export function inputContainer(inputId, label, control, display = null) {
  return tag("div", { class: "input-container" }, tag("label", { for: inputId }, tag("span", label), display), control);
}
