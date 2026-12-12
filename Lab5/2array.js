'use strict';

const array = () => {
  const arr = [];
  const fn = (index) => arr[index];
  fn.push = (value) => arr.push(value);
  fn.pop = () => arr.pop();
  return fn;
};

module.exports = { array };