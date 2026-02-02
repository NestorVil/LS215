"use strict";

// P:
//  Input: An array
//  Output: A new array. With the firstt element moved to the end
//  Requirements
//    Don't mutate the input array, has to be a new one
//    Within that new array, get the first element,
//    Move that element to the end of the array
//    If there's only one element, return a new array of only that element
//    If the argument isn't an array, returned undefined
//  Questions
//    Is the argument guranteed to always be an array?
//    What to do if it is not?
//    Is it possible for the array to be empty, or only have one element?
// E:
// rotateArray([7, 3, 5, 2, 9, 1]);       // [3, 5, 2, 9, 1, 7]
// rotateArray(['a', 'b', 'c']);          // ["b", "c", "a"]
// rotateArray(['a']);                    // ["a"]
// rotateArray([1, 'a', 3, 'c']);         // ["a", 3, "c", 1]
// rotateArray([{ a: 2 }, [1, 2], 3]);    // [[1, 2], 3, { a: 2 }]
// rotateArray([]);                       // []
// // return `undefined` if the argument is not an array
// rotateArray();                         // undefined
// rotateArray(1);                        // undefined
// // the input array is not mutated
// const array = [1, 2, 3, 4];
// rotateArray(array);                    // [2, 3, 4, 1]
// array;                                 // [1, 2, 3, 4]
// D:
//  Array. slice to make a new array, shift and push to move elements around
// A:
//  1. If not an array, return undefined
//  2. Make a copy of the argument array,
//  3. Get and remove the first element within the copy
//  4. Push that removed element to the end of the array
//  5. Return the copy

const rotateArray = function(arrayArg) {
  if (!arrayArg || !Array.isArray(arrayArg)) return undefined;
  if (arrayArg.length === 0) return [];

  let copiedArray = arrayArg.slice();
  let firstElement = copiedArray.shift();
  copiedArray.push(firstElement);

  console.log(copiedArray);
  return copiedArray;

};

rotateArray([7, 3, 5, 2, 9, 1]);       // [3, 5, 2, 9, 1, 7]
rotateArray(['a', 'b', 'c']);          // ["b", "c", "a"]
rotateArray(['a']);                    // ["a"]
rotateArray([1, 'a', 3, 'c']);         // ["a", 3, "c", 1]
rotateArray([{ a: 2 }, [1, 2], 3]);    // [[1, 2], 3, { a: 2 }]
rotateArray([]);                       // []

// return `undefined` if the argument is not an array
console.log(rotateArray() === undefined);                         // undefined
console.log(rotateArray(1) === undefined);                        // undefined


// the input array is not mutated
const array = [1, 2, 3, 4];
rotateArray(array);                    // [2, 3, 4, 1]
console.log(array);                                 // [1, 2, 3, 4]