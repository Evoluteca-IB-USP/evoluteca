import { runApp } from "../../../packages/shiny/index.js";
import { div } from "../../../packages/htmltools/index.js";
import { pageTitle } from "../../components/index.js";
import { appDir } from "../../urls.js";

export async function mountSimulator(root, entry) {
  const container = div({ class: "app" });
  root.append(pageTitle({ title: entry.title, summary: entry.summary }), container);
  document.title = `${entry.title} · Evoluteca`;

  try {
    await import("../../../packages/index.js");
    await runApp(appDir(entry.id), container);
  } catch (error) {
    console.error(error);
    container.replaceChildren(pageTitle({ title: "Este simulador não abriu.", summary: error.message }));
  }
}
