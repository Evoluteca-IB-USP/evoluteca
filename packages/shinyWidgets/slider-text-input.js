import { rangeControl, bindInput } from "../shiny/internal.js";


export function sliderTextInput(inputId, label, choices, selected = choices[0]) {
  const start = choices.indexOf(selected);
  if (start < 0) {
    throw new Error(`sliderTextInput("${inputId}"): ${selected} não está entre as escolhas.`);
  }
  const format = (index) => {
    const choice = choices[index];
    return typeof choice === "number" ? choice.toLocaleString("pt-BR") : String(choice);
  };
  const { container, range } = rangeControl({
    inputId, label, min: 0, max: choices.length - 1, step: 1, value: start, format,
  });

  return bindInput(container, inputId, {
    getValue: () => choices[range.valueAsNumber],
    onChange: (listener) => range.addEventListener("input", listener),
  });
}
