import { tags } from "../../../packages/htmltools/index.js";

export function pageTitle({ title, summary }) {
  return tags.header(
    { class: "page-title" },
    tags.h1(title),
    summary ? tags.p({ class: "page-title-summary" }, summary) : null
  );
}
