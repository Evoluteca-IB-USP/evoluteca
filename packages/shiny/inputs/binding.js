import { ReactiveValue } from "../reactive.js";

const bindings = new WeakMap();

export function bindInput(element, inputId, { getValue, onChange }) {
  element.dataset.inputId = inputId;
  bindings.set(element, { getValue, onChange });
  return element;
}


export function collectInputs(root) {
  const values = new Map();
  for (const element of root.querySelectorAll("[data-input-id]")) {
    const { getValue, onChange } = bindings.get(element);
    const value = new ReactiveValue(getValue());
    onChange(() => value.set(getValue()));
    values.set(element.dataset.inputId, value);
  }

  return new Proxy({}, {
    get(_, name) {
      if (typeof name === "symbol") return undefined;
      if (!values.has(name)) {
        throw new Error(`Não existe o input "${name}". Os inputs são: ${[...values.keys()].join(", ")}.`);
      }
      return values.get(name).get();
    },
  });
}
