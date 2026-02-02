"use strict";

// P:
//  Input: Two arguments, a number, and a second number, representing the
//    last digits of that number
//  Output: A number, where the 'nth' digit is moved to the end
// 735291, 3
// 735219, 2
// 735912, 1

const rotateRightmostDigits = function(wholeNum, idx) {
  let arrayOfNums = [...String(wholeNum)];
  let removedNum = arrayOfNums.at(-idx);
  let numIdx = arrayOfNums.indexOf(removedNum);
  removedNum = arrayOfNums.splice(numIdx, 1);
  arrayOfNums.push(removedNum);

  console.log(arrayOfNums.join(''));
};

rotateRightmostDigits(735291, 1);      // 735291
rotateRightmostDigits(735291, 2);      // 735219
rotateRightmostDigits(735291, 3);      // 735912
rotateRightmostDigits(735291, 4);      // 732915
rotateRightmostDigits(735291, 5);      // 752913
rotateRightmostDigits(735291, 6);      // 352917