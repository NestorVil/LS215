"use strict";
// Fibonacci series is a series of numbers
// First two numbers are always 1 -> [1, 1];
// Subsequent numbers are the sum of the two previous nums
//  [1, 1] -> 1 + 1 = 2
//  [1, 1, 2] -> 2 + 1 = 3
//  [1, 1, 2, 3] -> 3 + 2 = 5
//  [1, 1, 2, 3, 5] -> 5 + 8 = 13
//  [1, 1, 2, 3, 5, 13....]

//  Input: A number
//  Output: A number, representing the idx of the first num
//    in the fibonacci sequence that is as long as the inputNum

//  May assume that the argument is always an integer
//  May assume the argument is always greater or equal to 2
//  If the inputNum is 2
//  [1, 1, 2, 3, 5, 8, 13] -> Will need to return the idx of 13
//    because 13 is 2 digits. So 7th idx? (idx + 1)
// E:
// findFibonacciIndexByLength(2n) === 7n;    // 1 1 2 3 5 8 13
// findFibonacciIndexByLength(3n) === 12n;   // 1 1 2 3 5 8 13 21 34 55 89 144
// findFibonacciIndexByLength(10n) === 45n;
// findFibonacciIndexByLength(16n) === 74n;
// findFibonacciIndexByLength(100n) === 476n;
// findFibonacciIndexByLength(1000n) === 4782n;
// findFibonacciIndexByLength(10000n) === 47847n;
// The last example may take a minute or so to run.

// D:
//  Work with an array, with the first two numbers being 1, and 1
//  Keep adding the last two numbers in the sequence together, and check
//    if the digit count is equal to the argument
// sequence.push([1, 1].at(-1) + [1, 1].at(-2))
// A:
//  1. Create 'fibSequence' and set it to [1, 1]
//  2. While the last element in 'fibSequence' is not as long as 'inputNum'
//  3. Add the last two digits within 'fibSequence' together, and push it back
//  4. Return the last idx of 'fibSequence' + 1

const findFibonacciIndexByLength = function(digitAmount) {
  const fibSequence = [1n, 1n];
  let returningIdx = 2n;
  let firstIdx = 1;
  let secondIdx = 2;

  while (String(fibSequence.at(-firstIdx)).length !== digitAmount) {
    console.log(fibSequence);
    fibSequence.push(fibSequence.at(-1) + fibSequence.at(-2));
    idx += 1n;
  }

  console.log(idx);
};

findFibonacciIndexByLength(2n);    // 1 1 2 3 5 8 13
findFibonacciIndexByLength(3n) === 12n;   // 1 1 2 3 5 8 13 21 34 55 89 144
// findFibonacciIndexByLength(10n) === 45n;
// findFibonacciIndexByLength(16n) === 74n;
// findFibonacciIndexByLength(100n) === 476n;
// findFibonacciIndexByLength(1000n) === 4782n;
// findFibonacciIndexByLength(10000n) === 47847n;

// The last example may take a minute or so to run.