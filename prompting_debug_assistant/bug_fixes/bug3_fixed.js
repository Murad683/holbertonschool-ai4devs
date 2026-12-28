#!/usr/bin/env node
// Find the median of a list of numbers.

function median(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }
  return sorted[middle];
}

console.log(median([3, 1, 2]));
console.log(median([10, 9, 1]));
console.log(median([1, 2, 10, 30]));
