"use strict";
// 7 3 5 2 9 1
// 3 5 2 9 1 7
// One rotation, ignore the first num
// 3    5 2 9 1 7
// 3    2 9 1 7 5
// Two rotations, ignore ignore the first 2
// 3 2    9 1 7 5
// 3 2    1 7 5 9
// Three rotations, ignore the first 3
// 3 2 1   7 5 9
// 3 2 1   5 9 7
// Four rotations, ignore the first 4
// 3 2 1 5    9 7
// 3 2 1 5    7 9
// Five rotations, ignore the first 5
// 3 2 1 5 7     9
// 3 2 1 5 7     9
// P:
//  Input: A number
//  Output A number, rotated the maximum amount of times
//  Requirements:
//    Requirements: Remove the first element of the input and push it
//      to the end by the length - 1 times
//    Each time doing this, ignore the first couple of numbers
//  Questions
//    Is the input guaranteed to always be a non negative number?
// E:
// maxRotation(735291);          // 321579
// maxRotation(3);               // 3
// maxRotation(35);              // 53
// maxRotation(105);             // 15 -- the leading zero gets dropped
// maxRotation(8703529146);      // 7321609845
// D:
//  Turn the number input into a string, then perhaps an array
//  Perhaps a second array, sliced to the current rotation I'm working on

// A:
//  1. Turn the inputNum into a string, then split that string into an array
//  2. Create a new array 'returningArray'
//  3. Iterate over 'splitNums' while keeping track of the idx
//  4. Create two new arrays within the iteration, only caring for the elements
//      before the idx, and after the idx.
//      Append whats within the before idx array to 'returningArray'
//  5. For that new array, remove the first element, then push it back to the
//    end of it
//

const maxRotation = function(inputNum) {
  let splitNums = String(inputNum).split('');
  let returningArray = [];
  let len = splitNums.length;

  for (let idx = 0; returningArray.length !== len; idx += 1) {
    let beforeIdx = splitNums.slice(0, idx);

    if (beforeIdx.at(-1) !== undefined) {
      returningArray.push(beforeIdx.at(-1));
    }

    let firstElement = splitNums.splice(idx, 1)[0];
    splitNums.push(firstElement);
  }

  return (Number(returningArray.join('')));
};

console.log(maxRotation(735291) === 321579);          // 321579
maxRotation(3);               // 3
maxRotation(35);              // 53
maxRotation(105);             // 15 -- the leading zero gets dropped
maxRotation(8703529146);      // 7321609845