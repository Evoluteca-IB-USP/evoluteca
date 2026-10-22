let running = null;

function track(node) {
  if (running) node.dependents.add(running);
}

function invalidateAll(dependents) {
  const list = [...dependents];
  dependents.clear();
  for (const dependent of list) dependent.invalidate();
}

function runAs(node, body) {
  const previous = running;
  running = node;
  try {
    return body();
  } finally {
    running = previous;
  }
}

export class ReactiveValue {
  constructor(value) {
    this.value = value;
    this.dependents = new Set();
  }

  get() {
    track(this);
    return this.value;
  }

  set(value) {
    if (Object.is(value, this.value)) return;
    this.value = value;
    invalidateAll(this.dependents);
  }
}

class ReactiveExpression {
  constructor(fn) {
    this.fn = fn;
    this.valid = false;
    this.dependents = new Set();
  }

  get() {
    track(this);
    if (!this.valid) {
      this.value = runAs(this, this.fn);
      this.valid = true;
    }
    return this.value;
  }

  invalidate() {
    if (!this.valid) return;
    this.valid = false;
    invalidateAll(this.dependents);
  }
}

export function reactive(fn) {
  const expression = new ReactiveExpression(fn);
  return () => expression.get();
}

const queue = new Set();
let scheduled = false;

function flush() {
  scheduled = false;
  const observers = [...queue];
  queue.clear();
  for (const observer of observers) observer.run();
}

// Roda uma vez por quadro, mesmo que vários inputs mudem juntos.
export class Observer {
  constructor(fn) {
    this.fn = fn;
    this.run();
  }

  run() {
    runAs(this, this.fn);
  }

  invalidate() {
    queue.add(this);
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flush);
    }
  }
}
