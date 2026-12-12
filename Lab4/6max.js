'use strict';

const max = (matrix) => {
  let result = Number.NEGATIVE_INFINITY;
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      result = Math.max(result, matrix[i][j]);
    }
  }
  return result;
};

module.exports = { max };