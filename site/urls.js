// As páginas são pastas com index.html: "simuladores/" abre simuladores/index.html.
export const pageUrl = (path) => new URL(`../${path}`, import.meta.url).href;

export const simulatorUrl = (id) => pageUrl(`simuladores/?s=${encodeURIComponent(id)}`);

export const appDir = (id) => pageUrl(`apps/${id}`);

export const imageUrl = (file) => new URL(`images/${file}`, import.meta.url).href;
