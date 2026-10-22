import { tag } from "../../htmltools/index.js";
import { bindInput } from "./binding.js";


export function actionButton(inputId, label) {
  const button = tag("button", { type: "button", class: "button action-button", id: inputId }, label);
  let clicks = 0;
  button.addEventListener("click", () => clicks++);

  return bindInput(button, inputId, {
    getValue: () => clicks,
    onChange: (listener) => button.addEventListener("click", listener),
  });
}
