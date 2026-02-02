// 8763 -> 3 becomes 3
//      -> 6 becomes 3 (6 times 2 = 12     12 - 9 = 3)
//      -> 7 becomes 7
//      -> 8 becomes 7 (8 * 2 = 16       16 - 9 = 7)
// 7733 -> (7 + 7 + 3 + 3) -> 20
// If ^ number ends in 0, it's valid, otherwise invalud
// P:
//  Input: A number in string format
//  Output: A boolean value if the input string passes the Luhn Formulat
//  Rules:
//    The string has to be cleaned of any non digits
//    The string should be reversed
//    For every other digit, multiply by 2, and if the result is greater than 10, subtract 9
//    Add the digits together
//    If t he resulting digit ends in a 0, it is valid, otherwise invalid
//  Question:
//    Checking if its valid. Am I returning a boolean value or a string
//      'valid', 'invalid'        -> return boolean
//    Is it possible to have no input?          -> undefined
//    Is it possible to get a string that has no numbers? Yes -> undefined
// E:
//  console.log(passesLuhnFormula('1111') === false);
//  console.log(passesLuhnFormula('8763') === true);
//  console.log(passesLuhnFormula('8   7ggegr6{}3') === true);
//  console.log(passesLuhnFormula('') === undefined);
//  console.log(passesLuhnFormula('fwdfwioejfweoi') === undefined);
//  console.log(passesLuhnFormula() === undefined);
// D:
//  Regex -> to clean out the string. string.replace(/[^0-9]/g, '');
//  Arrays -> from splitting and reversing, then multiplying every odd idx by 2 then maybe subtracing 
//    by 9, then collecting all those numbers together to add them.
//    string.split('').reverse().map(element, idx => idx % 2 === 1...).reduce()
// A:
//  1. If there is no input or it is not a string, return undefined
//  2. Clean out the string of any non digits, assign it to 'cleanedString'
//  3. If 'cleanedString' is empty, return undefined
//  4. Split 'cleanedString' by every character, then reverse it.
//  5. Iterate through the new array, keeping track of element and index
//    Turn the element into a number
//    If the index is even, return the element as is
//    If the index is odd, multiply it by 2, if that new number is greater than 10
//      return it subtracted by 9
//  6. Add all the numbers within the new array
//  7. If it ends in a 0, return true, else false
// C:

const passesLuhnFormula = function(inputStr) {
  if (!inputStr || (typeof inputStr !== 'string')) return undefined;

  inputStr = inputStr.replace(/[^0-9]/g, '');

  if (!inputStr) return undefined;

  let totalSum = inputStr.split('').reverse().map((element, idx) => {
    element = Number(element);
    if (idx % 2 === 0) {
      return element;
    }
    element *= 2;
    if (element >= 10) {
      return element - 9;
    }

    return element;
  })
    .reduce((total, current) => total + current);

  return totalSum % 10 === 0;
};

console.log(passesLuhnFormula('1111') === false);
console.log(passesLuhnFormula('8763') === true);
console.log(passesLuhnFormula('8   7ggegr6{}3') === true);
console.log(passesLuhnFormula('') === undefined);
console.log(passesLuhnFormula('fwdfwioejfweoi') === undefined);
console.log(passesLuhnFormula() === undefined);
console.log(passesLuhnFormula("2323 2005 7766 3554") === true);
console.log(passesLuhnFormula("2323/2005 7766.3554") === true);
console.log(passesLuhnFormula("2323/2005 7767.3554") === false);