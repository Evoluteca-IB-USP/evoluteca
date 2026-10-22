const packages = new Map();

export function registerPackage(name, exports) {
  packages.set(name, exports);
}

// Cada função vira um nome global que não aceita "=": no JS, ao contrário do R,
// uma variável com o nome de uma função apagaria a função.
export function attach(name, exports) {
  for (const [key, value] of Object.entries(exports)) {
    Object.defineProperty(globalThis, key, {
      configurable: true,
      enumerable: true,
      get: () => value,
      set() {
        throw new Error(`"${key}" já é uma função do pacote ${name}; escolha outro nome para a variável.`);
      },
    });
  }
}

export function library(name) {
  if (!packages.has(name)) {
    throw new Error(`Não existe o pacote "${name}". Os pacotes são: ${[...packages.keys()].join(", ")}.`);
  }
  attach(name, packages.get(name));
}
