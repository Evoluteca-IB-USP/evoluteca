import { collectInputs } from "./inputs/binding.js";
import { collectOutputs } from "./outputs/binding.js";

let pending = null;

export function shinyApp(ui, server) {
  pending = { ui, server };
  return pending;
}

// O app.js entra como script comum, e por isso dispensa import/export e const/let.
// shinyApp() deixa o app em pending; ele é retirado quando o script termina.
// Erro dentro do script chega pelo evento "error" da janela, não pelo do script.
function loadApp(appDir) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${appDir}/app.js`;

    const failed = (event) => {
      window.removeEventListener("error", failed);
      event.preventDefault();
      reject(event.error ?? new Error(event.message ?? `Não achei ${appDir}/app.js.`));
    };
    window.addEventListener("error", failed);
    script.addEventListener("error", failed);
    script.addEventListener("load", () => {
      window.removeEventListener("error", failed);
      const app = pending;
      pending = null;
      app ? resolve(app) : reject(new Error("O app.js precisa terminar com shinyApp(ui, server)."));
    });

    document.head.append(script);
  });
}

// Como no R, runApp(appDir) abre o app.js da pasta; aqui ele é desenhado dentro de container.
export async function runApp(appDir, container) {
  const app = await loadApp(appDir);
  if (!(app.ui instanceof Node) || typeof app.server !== "function") {
    throw new Error("O simulador precisa terminar com shinyApp(ui, server).");
  }
  container.replaceChildren(app.ui);
  app.server(collectInputs(container), collectOutputs(container));
}
