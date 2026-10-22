import { tag } from "../../htmltools/index.js";
import { bindInput } from "./binding.js";
import { inputContainer } from "./input-container.js";

function decimalPlaces(step) {
  const text = String(step);
  if (text.includes("e-")) return Number(text.split("e-")[1]);
  return (text.split(".")[1] || "").length;
}

function formatNumber(value, places) {
  return value.toLocaleString("pt-BR", { minimumFractionDigits: places, maximumFractionDigits: places });
}

function defaultStep(min, max, value) {
  return [min, max, value].every(Number.isInteger) ? 1 : (max - min) / 100;
}

// Deslizante com rótulo e valor à vista; sliderTextInput reaproveita.
export function rangeControl({ inputId, label, min, max, step, value, format }) {
  const display = tag("output", { class: "input-value", for: inputId }, format(value));
  const range = tag("input", { type: "range", class: "slider", id: inputId, min, max, step, value });

  const paint = () => {
    const fraction = (range.value - range.min) / (range.max - range.min || 1);
    range.style.setProperty("--filled", `${fraction * 100}%`);
  };
  paint();
  range.addEventListener("input", () => {
    display.textContent = format(range.valueAsNumber);
    paint();
  });

  return { container: inputContainer(inputId, label, range, display), range };
}

export function sliderInput(inputId, label, min, max, value, step = defaultStep(min, max, value)) {
  const places = decimalPlaces(step);
  const format = (number) => formatNumber(number, places);
  const { container, range } = rangeControl({ inputId, label, min, max, step, value, format });

  return bindInput(container, inputId, {
    getValue: () => Number(range.valueAsNumber.toFixed(places)),
    onChange: (listener) => range.addEventListener("input", listener),
  });
}
