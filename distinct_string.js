// P:
//  Input: An array of strings, and an integer (k)
//  Output: The kth distinct string present in the array
//  Rules
//    Looking for distinct strings (a string that is present only once in an array)
//    If there are fewer than k distinct strings, return an empty array
//    The output is the earliest encountered string in the aray
//    Keep track if a string in the array is distinct
//    Return the kth string in that distinct array
//  Questions:
//    'Will the array always be filled purely with just strings'
//    'Can the array be empty'
//    'Can the array contain only one string?'
//    'Will I always be provided at least one array'
//    'Will the 2nd argument always be provided?'
//    'Will the 2nd argument always be a non negative number'
//    'What should I do if it isn't a non negative number'
// E:
// console.log(distinctString(["d","b","c","b","c","a"], 2) === 'a'); // "a"
// console.log(distinctString(["d","b","c","b","c","a"], 0) === null);
// console.log(distinctString(["d","b","c","b","c","a"], -1) === null);
// console.log(distinctString([], 3) === null);
// console.log(distinctString(['a']) === null);
// console.log(distinctString(["d","b","c","b","c","a"], -1) === null);
// console.log(distinctString(["d","b","c","b","c","a"], 2, 5, 3, 3) === 'a');
// console.log(distinctString(["d","b","c","b","c","a"], 2, 5, 3, 3) === 'a');
// D:
//  Set - uniquness
//  Turn it back to an array for indexing
// A:
//  1. If the 2nd argument is not present, or not a non-negative number, return null
//  2. If there are no arguments, return null
//  3. If the first argument isn't an array, return null
//  4. If any element within the array is not a string, turn it into a string.
//  5. Iterate through the array, keeping track of the element and index
//    For each iteration, look at the rest of the array one higher than the current iteration
//    If that new array, if it doesn't contain the current element, archive that element
//    otherwise do nothing with it
//  6. Put all archived elements into a new array, return the kth amount of that array
// C:
const distinctString = function(arr, kthAmount) {
  if (!kthAmount || kthAmount <= 0) return null;
  if (!arr) return null;
  if (arr.length === 0) return null;

  let stringedArr = arr.map(element => String(element));
  let alreadyIterated = [];
  let uniqueStrings = [];

  stringedArr.forEach((element, idx) => {
    let slicedArray = stringedArr.slice(idx + 1);
    let notInFuture = !slicedArray.includes(element);
    if (notInFuture && !alreadyIterated.includes(element)) {
      uniqueStrings.push(element);
    }
    alreadyIterated.push(element);
  });

  if (uniqueStrings.length < kthAmount) {
    return '';
  }
  return uniqueStrings[kthAmount - 1];
};

console.log(distinctString(["d","b","c","b","c","a"], 2) === 'a'); // "a"
console.log(distinctString(["d","b","c","b","c","a"], 0) === null);
console.log(distinctString(["d","b","c","b","c","a"], -1) === null);
console.log(distinctString([], 3) === null);
console.log(distinctString(['a']) === null);
console.log(distinctString(["d","b","c","b","c","a"], -1) === null);
console.log(distinctString(["d","b","c","b","c","a"], 2, 5, 3, 3) === 'a');
console.log(distinctString(["d","b","c","b","c","a"], 2, 5, 3, 3) === 'a');