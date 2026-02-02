"use strict";

// P:
//  Input: Two arguments. 1st: Object opponent: position pairs
//                        2nd: Number (the current position)
//  Output: A number, representating the number closest to the 2nd num arg

//  Rules:
//    If two position pairs are equally distant to the current position,
//      return the highest of the two
//    Possible for some position pair arguments to be special numbers like
//      'null'
//    If an object is empty, return null

//    Question: Is it possible for the first "position pairs" obj to be missing
//              Is it possible for the 2nd argument to be missing or not a num
//              What to do in either of these cases?
//              Can the object argument be empty? Or not have any nums as values
// E:
// console.log(findClosestOpponent({
//   "Opponent 1" : 1,
//   "Opponent 2" : 15,
//   "Opponent 3" : 37
// }, 10) === 15); // 15

// Maybe get the number values, find if one matches the current position
// If none match, get the two numbers closest to it and find the abs difference
// in each
// Get the highest

// console.log(findClosestOpponent({
//   "Opponent 1a" : 1,
//   "Opponent 1b" : 5
// }, 3) === 5); // 5

// console.log(findClosestOpponent({
//   "Opponent 1a" : 1, "Opponent 1b" : 5,
//   "Opponent 1c" : 50, "Opponent 1d" : 100, "Opponent 1e" : null
// }, 150) === 100); // 100

// console.log(findClosestOpponent({}, 150) === null); // null

// console.log(findClosestOpponent({
//   "Atlas" : 1,
//   "Luna" : 15,
//   "" : 37
//   "": 'a'
// }, 10) === 15); // 15

// console.log(findClosestOpponent({
//   "Opponent 1a" : null, "Opponent 1b" : 5, "Opponent 1c" : null,
//   "Opponent 1d" : null, "Opponent 1e" : 200, "Opponent 1f" : 400
// }, 300)); // 400

// D:
//  Turn the object into an array of only values [1, 15, 37]
//  Then find if it includes the current arg, array.includes(currentArg);
//  Maybe can do some sorting, involving the array + the current arg:
//    [1, '10', 15, 37];
//    Once I have this, can find the idx of my special number, get the nums
//      one and one higher from it and get which is shorter distance
//  Arrays, sorting, findingIdx, absolute differences/values, Math.max
// A:
//  1. If the object is empty, return null
//  2. Get the values from 'positions' obj, assign it to 'numPositions'
//  3. Filter out non numbers from 'numPositions'.
//  4. Search numPositions if it has 'position'. If it does return 'position'
//  5. Insert 'position' into 'numPositions' then sort it.
//  6. After sorting, find the idx of 'position', and get the number one lower and one higher
//  7. Get absolute difference between 'position' and lower, then higher, return the number
//      that has the lowest.
//  8. If both are equal, return the largest number between the one lower and one higher
// C:

const getPositions = function(numPositions, position) {
  numPositions = numPositions.filter(value => Number.isFinite(value));
  numPositions.push(position);
  numPositions.sort((a, b) => a - b);

  let positionIdx = numPositions.indexOf(position);
  let lowerNum = numPositions[positionIdx - 1];
  let higherNum = numPositions[positionIdx + 1];

  return [lowerNum, higherNum];
};

const findClosestOpponent = function(positions, position) {
  let numPositions = Object.values(positions);

  if (numPositions.length === 0) return null;

  if (numPositions.includes(position)) return position;

  let [ lowerNum, higherNum ] = getPositions(numPositions, position);

  if (lowerNum === undefined) {
    return higherNum;
  } else if (higherNum === undefined) {
    return lowerNum;
  }

  let absoluteDifferenceLower = position - lowerNum;
  let absoluteDifferenceHigher = position - higherNum;

  if (absoluteDifferenceLower < absoluteDifferenceHigher) {
    return lowerNum;
  } else if (absoluteDifferenceLower > absoluteDifferenceHigher) {
    return higherNum;
  } else {
    return Math.max(higherNum, lowerNum);
  }
};

console.log(findClosestOpponent({
  "Opponent 1" : 1,
  "Opponent 2" : 15,
  "Opponent 3" : 37
}, 10) === 15); // 15

console.log(findClosestOpponent({
  "Opponent 1a" : 1,
  "Opponent 1b" : 5
}, 3) === 5); // 5

console.log(findClosestOpponent({
  "Opponent 1a" : 1,
  "Opponent 1b" : 5
}, 5) === 5); // 5

console.log(findClosestOpponent({
  "Opponent 1a" : 1, "Opponent 1b" : 5,
  "Opponent 1c" : 50, "Opponent 1d" : 100, "Opponent 1e" : null
}, 150) === 100); // 100

console.log(findClosestOpponent({}, 150) === null); // null

console.log(findClosestOpponent({
  "Atlas" : 1,
  "Luna" : 15,
  "" : 37,
}, 10) === 15); // 15

console.log(findClosestOpponent({
  "Opponent 1a" : null, "Opponent 1b" : 5, "Opponent 1c" : null,
  "Opponent 1d" : null, "Opponent 1e" : 200, "Opponent 1f" : 400
}, 300) === 400); // 400