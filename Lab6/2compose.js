'use strict';

const compose = (...fns) => {
  const handlers = [];
  const f = (x) => {
    try {
      return fns.reduceRight((acc, fn) => fn(acc), x);
    } catch (error) {
      for (const handler of handlers) {
        handler(error);
      }
    }
  };
  f.on = (name, handler) => {
    if (name === 'error') handlers.push(handler);
  };
  return f;
};

module.exports = { compose };