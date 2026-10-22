function setAttributes(element, attributes) {
  for (const [name, value] of Object.entries(attributes)) {
    if (value === null || value === undefined || value === false) continue;
    element.setAttribute(name, value === true ? "" : value);
  }
}

// Como no htmltools: um objeto vira atributos, e o resto vira filhos.
export function tag(name, ...args) {
  const element = document.createElement(name);
  for (const arg of args.flat(Infinity)) {
    if (arg === null || arg === undefined || arg === false) continue;
    if (arg instanceof Node) element.append(arg);
    else if (typeof arg === "object") setAttributes(element, arg);
    else element.append(String(arg));
  }
  return element;
}

const names = [
  "a", "br", "button", "code", "div", "em", "figcaption", "figure", "footer",
  "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "img", "input", "label",
  "li", "main", "nav", "output", "p", "pre", "section", "span", "strong", "ul",
];

export const tags = Object.fromEntries(names.map((name) => [name, (...args) => tag(name, ...args)]));

export const { a, br, code, div, em, h1, h2, h3, h4, h5, h6, hr, img, p, pre, span, strong } = tags;
