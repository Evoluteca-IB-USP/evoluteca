import { siteHeader } from "./header.js";
import { siteFooter } from "./footer.js";

export function mountFrame() {
  document.body.prepend(...siteHeader());
  document.body.append(siteFooter());
}
