"use strict";

// P:
//  Input: Two version Numbers ('1.0.5', '4.2.3.0');
//  Output: 1 or -1 or 0.
//          1 if firstNum is greater than secondNum
//          -1 if firstNum is less than secondNum
//          0 if they are equal
// Rules:
//    Will be checking two arguments to see which is greater or lesser or equal
//    The leftmost number will always take priority (1 > .1) (2.0 > 1.18.9)
//      (1.2 === 1.2.00)
//    If any of the args have anything othr than digits or the '.' character
//      return null.

//  Question:
//    Will my inputs be in string format? Wil lit be two separate arguments?
//    Will it be two strings in an array?
//    Can I assume there will always be two arguments?
//    If not two, return null

// E:
// comparingVersionNumber('13.37', '1.18.2') === 1;   // 1st is greater than 2nd
// comparingVersionNumber('1.18.2', '13.37') === -1;  // 1st is lesser than 2nd
// comparingVersionNumber('1.2', '1.2.0.0.0.0') === 0; // Both are equal
// comparingVersionNumber('1,2', '1.2.0.0.0.0') === null; // Has a ',';
// comparingVersionNumber('1.2', '1.2.0.B.0.0') === null; // Has a 'B';
// comparingVersionNumber('1.2') === null;                // Only one arg
// comparingVersionNumber('1.2', '1.2', '1.2') === null;  // More than 2 args

// D:
//  Strings -> Check if any non-digit or '.' character exists in either
//    (regex) -> str.search(/[^.0-9]/g) -> Is not -1, then should return null
//  Can also split both strings by the '.' character -> {
//                                              firstArg: [13, 37],
//                                              secondArg: [1, 18, 2, 0, 0],
//                                              }

// A:
//  1. Check if I have only two arguments, return null if not
//  2. Check if anything beisdes a num or '.' exists in my args, if they do return null
//  3. Split both args by the '.' character, place them in 'versionsObj':
//    {firstVersion: [splitArg],  secondVersion: [split]}
//  4. Find the longest and shortest length version (by elements) ->
//      shortest = secondVersion ([1.2]);
//      longest = firstVersion   ([1. 2. 3]);
//  5. Iterate over the longestVersion:
//      While keeping track of the current idx element, check if the element of 'longest'
//        is greater, shorter, or the same as the respective element of 'shortest'
//        if greater, return 1
//        if shorter, return -1
//        if the same, continue iteration
//      if made it to the end and nothing has been returned
//        if the longest has a number bigger than 0 in any of its elements
//          return 1, else if its pure 0s after, return 0

// C:

// const potentialZeros = function(versionsObj, longest, outerIdx) {
//   if (!longest) {
//     longest = versionsObj.firstVer.length > versionsObj.secondVer.length ?
//       {first: versionsObj.firstVer} :
//       {second: versionsObj.secondVer};
//   }

//   let isBigger = Object.values(longest)[0].slice(outerIdx,)
//     .some((num) => Number(num) > 0);

//   if (Object.keys(longest)[0] === 'first') {
//     return isBigger ? 1 : 0;
//   } else {
//     return isBigger ? -1 : 0;
//   }
// };

// const happyPathLength = function(versionsObj) {
//   let outerIdx = 0;
//   let longest;

//   for (let idx = 0; idx < versionsObj.firstVer.length; idx += 1, outerIdx += 1) {
//     if (versionsObj.firstVer[idx] === undefined) {
//       // longest = versionsObj.secondVer;
//       break;
//     }

//     if (versionsObj.secondVer[idx] === undefined) {
//       // longest = versionsObj.firstVer;
//       break;
//     }
//     if (Number(versionsObj.firstVer[idx]) > Number(versionsObj.secondVer[idx])) {
//       return 1;
//     } else if (Number(versionsObj.firstVer[idx]) < Number(versionsObj.secondVer[idx])) {
//       return -1;
//     }
//   }

//   return potentialZeros(versionsObj, longest, outerIdx);
// };

// const comparingVersionNumber = function(firstVer, secondVer) {
//   if (arguments.length !== 2) return null;

//   if (firstVer.search(/[^.0-9]/g) !== -1 || secondVer.search(/[^.0-9]/g) !== -1) {
//     return null;
//   }

//   const versionsObj = {};
//   versionsObj.firstVer = firstVer.split('.');
//   versionsObj.secondVer = secondVer.split('.');

//   return happyPathLength(versionsObj);
// };

// console.log(comparingVersionNumber('13.37', '1.18.2') === 1);   // 1st is greater than 2nd
// console.log(comparingVersionNumber('1.18.2', '13.37') === -1);  // 1st is lesser than 2nd
// console.log(comparingVersionNumber('14', '13.37') === 1);  // 1st is lesser than 2nd
// console.log(comparingVersionNumber('1.2', '1.2.0.0.0.1') === -1); // Both are equal
// console.log(comparingVersionNumber('1.2.0.0.0.1', '1.2') === 1); // Both are equal
// console.log(comparingVersionNumber('1,2', '1.2.0.0.0.0') === null); // Has a ',';
// console.log(comparingVersionNumber('1.2', '1.2.0.B.0.0') === null); // Has a 'B';
// console.log(comparingVersionNumber('1.2') === null);                // Only one arg
// console.log(comparingVersionNumber('1.2', '1.2', '1.2') === null);  // More than 2 args

// Launchschools much better solution
function compareVersions(versionA, versionB) {
  let validChars = /^[0-9]+(\.[0-9]+)*$/;

  if (!validChars.test(versionA) || !validChars.test(versionB)) {
    return null;
  }

  let aParts = versionA.split('.').map(Number);
  let bParts = versionB.split('.').map(Number);

  for (let i = 0; i < Math.max(aParts.length, bParts.length); i += 1) {
    let aValue = aParts[i] || 0;
    let bValue = bParts[i] || 0;

    if (aValue > bValue) {
      return 1;
    } else if (aValue < bValue) {
      return -1;
    }
  }

  return 0;
}