import { card, cardList, pageTitle } from "../../components/index.js";
import { simulatorUrl } from "../../urls.js";

export function mountCatalog(root, catalog) {
  root.append(
    pageTitle({ title: "Simuladores" }),
    cardList(catalog.map(({ id, title, summary }) => card({ title, summary, href: simulatorUrl(id) })))
  );
}
