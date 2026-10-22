import { tags } from "../../../packages/htmltools/index.js";

export function card({ title, summary, href }) {
  return tags.a(
    { class: "card", href },
    tags.span({ class: "card-title" }, title),
    summary ? tags.span(summary) : null
  );
}

export function cardList(cards) {
  return tags.ul({ class: "card-list" }, ...cards.map((item) => tags.li(item)));
}
