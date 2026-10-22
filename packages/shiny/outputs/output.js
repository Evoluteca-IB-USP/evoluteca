import { tag } from "../../htmltools/index.js";
import { Observer } from "../reactive.js";

// Desenha no output o que build() devolve; se der erro, mostra a mensagem no lugar.
export function showOutput(element, build) {
  try {
    element.replaceChildren(build());
  } catch (error) {
    console.error(error);
    element.replaceChildren(tag("p", { class: "output-error" }, error.message));
  }
}

// Comum a todo render*: redesenha sempre que um input lido em build() muda.
export function observeOutput(element, build) {
  new Observer(() => showOutput(element, build));
}
