import { tags } from "../../packages/htmltools/index.js";
import { pageUrl, imageUrl } from "../urls.js";
import { brand, footerNotes, institutions, sitePages } from "./site-info.js";

function linkColumn(title, links) {
  return tags.div(
    tags.h2({ class: "footer-title" }, title),
    tags.ul({ class: "footer-list" }, ...links.map(({ name, href }) => tags.li(tags.a({ href }, name))))
  );
}

function footerLogos() {
  return tags.div(
    { class: "footer-logos" },
    ...institutions.map(({ key, name, href, footerImage }) =>
      tags.a({ href, title: name }, tags.img({ class: `footer-${key}-logo`, src: imageUrl(footerImage), alt: name }))
    )
  );
}

export function siteFooter() {
  return tags.footer(
    { class: "site-footer" },
    tags.div(
      { class: "page-column footer-columns" },
      linkColumn(brand.name, sitePages.map(({ name, path }) => ({ name, href: pageUrl(path) }))),
      linkColumn("Institucional", institutions),
      footerLogos()
    ),
    tags.div({ class: "footer-bottom" }, tags.div({ class: "page-column" }, ...footerNotes.map((note) => tags.p(note))))
  );
}
