'use strict';

const sum = (...args) => {
  let acc = 0;
  let index = 0;
  do {
    acc += args[index] || 0;
    index++;
  } while (index < args.length);
  return acc;
};

module.exports = { sum };