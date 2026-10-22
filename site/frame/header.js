import { tags } from "../../packages/htmltools/index.js";
import { pageUrl, imageUrl } from "../urls.js";
import { brand, institutions, sitePages } from "./site-info.js";

function uspStripes() {
  return [tags.div({ class: "top-stripe" }), tags.div({ class: "bottom-stripe" })];
}

function logoBar() {
  return tags.div(
    { class: "logo-bar" },
    tags.div(
      { class: "page-column" },
      ...institutions.map(({ key, name, href, barImage }) =>
        tags.a(
          { class: "institutional-logo", href, title: name },
          tags.img({ class: `${key}-logo`, src: imageUrl(barImage), alt: name })
        )
      )
    )
  );
}

function isCurrent(path) {
  const here = window.location.pathname.replace(/index\.html$/, "");
  return new URL(pageUrl(path)).pathname === here;
}

function siteMenu() {
  return tags.nav(
    { class: "site-menu", "aria-label": "Páginas do site" },
    ...sitePages.map(({ name, path }) =>
      tags.a(
        { class: "menu-item", href: pageUrl(path), "aria-current": isCurrent(path) ? "page" : false },
        name
      )
    )
  );
}

// Listras da USP, barra de logos e cabeçalho com o menu.
export function siteHeader() {
  return [
    ...uspStripes(),
    logoBar(),
    tags.header(
      { class: "site-header" },
      tags.div(
        { class: "page-column" },
        tags.a(
          { class: "brand", href: pageUrl("") },
          tags.span({ class: "brand-name" }, brand.name),
          tags.span({ class: "brand-institution" }, brand.institution)
        ),
        siteMenu()
      )
    ),
  ];
}
