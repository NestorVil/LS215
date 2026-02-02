// P:
//  Input: Array of integers 'num'
//  Output: A number from 'num', the third largest in the array
//  Rules:
//    If the third largest doesn't exist, return the greatest number
//    Not allowed to sort the array
// Questions
//  Will I always be given an array?                     -> No, return undefined
//  What should I do if there are more than one arguments? -> Yes, return undefined
//  Will the array always be populated by just numbers? -> No, only account for numbers
//  What to do with elements that aren't numbers?   -> Don't account for them
//  Will the numbers be unique, so it can't be something like [1, 1, 2] -> Only count for unique numbers
//  What to do if it is something like ^
//  Can the array contain fewer than 3 elements   -> Yes, return greatest number
//  What to do with sparse arrays?                -> Don't count for sparse arrays
//  What to do about NaN and Infinity -Infinity?  -> Don't count them
// E:
//  console.log(thirdMax([3, 2, 1]) === 1);
//  console.log(thirdMax({}) === undefined);
//  console.log(thirdMax([3, 2, 1], 1, 2) === undefined);
//  console.log(thirdMax([3, 2, 'a', '', [], 1]) === 1);
//  console.log(thirdMax([1, 1, 2]) === 2);
//  console.log(thirdMax([3, 2]) === 3)
//  console.log(thirdMax([3, 2, 1, ,]) === 1)
//  console.log(thirdMax([3, 2, 1, Infinity, Nan, -Infinity]) === 1)
// D:
//  Use array.prototype.filter to remove non numbers, special nums (Nan, Infi)
//  Turn it into a set then back to an array for uniqueness
//  Then maybe a combination of Math.max, array.indexof, array.splice, length
// A:
//  1. Check if I have at least one argument, and that it's an array, if not return undefined
//  2. Filter through 'nums'
//    Only bring back numbers, filter out non nums and Nan, Infinity, -Infinity
//  3. Turn nums into a set, then turn it back into an array.
//  4. If the length of 'nums' now is less than 3, return the max num
//  5. Get the max value from nums', find the inex of where that max value is
//  6. Remove that index from nums
//  7. Repeat 5, 6 two more times
//  8. Return the last max num

const thirdMax = function(nums) {
  if (arguments.length !== 1 || !Array.isArray(nums)) return undefined;

  nums = nums.filter(element => {
    if (!(typeof element === 'number') || !Number.isFinite(element)) {
      return false;
    }
    return true;
  });

  nums = Array.from(new Set(nums));

  if (nums.length < 3) {
    return Math.max(...nums);
  }

  let amount = 2;

  for (let idx = 0; idx < amount; idx += 1) {
    let currentMax = Math.max(...nums);
    let currentIdx = nums.indexOf(currentMax);
    nums.splice(currentIdx, 1);
  }

  return Math.max(...nums);
};

console.log(thirdMax([3, 2, 1]) === 1);
console.log(thirdMax({}) === undefined);
console.log(thirdMax([3, 2, 1], 1, 2) === undefined);
console.log(thirdMax([3, 2, 'a', '', [], 1]) === 1);
console.log(thirdMax([1, 1, 2]) === 2);
console.log(thirdMax([3, 2]) === 3);
console.log(thirdMax([3, 2, 1,]) === 1);
console.log(thirdMax([3, 2, 1, Infinity, NaN, -Infinity]) === 1);
console.log(thirdMax([1, 2, 3, 4]) === 2);