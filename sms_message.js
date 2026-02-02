// P:
//  Input: A user-entered phone number which contains
//      digits, spaces, dashes, dots, paranthesis
//      (The spaces, dashes, dots, paranthesis may be ignored)
//  Output: The cleaned up version of the user input
//        (10 digits)
// Rules:
//  If a bad number, return a string of 10 0s, '0000000000'
//  Bad numbers:
//    Phone number less than 10 digits
//    Phone number is more than 11 digits
//    If the number is 11 digits, but the first number is not a 1
//  (If the number is 11 digits, and the first number is a 1, remove the one
//    and return the last 10 digits)
// Question:
//  Is the input expected to be a string?                                     --> It is indeed a string
//  What to do if it isn't a string?                                          --> return undefined
//  Will the string only contain digits, spaces, dashes, dots, paranthesis?   --> No, just clean it up (only care about digits)
//  What to do when there's no input?                                         --> return undefined
//  What do when there's more than 1 arg                                      --> Just ignore further argumetns
// E:
//  console.log(cleanedPhoneNumber('1234567890') === '1234567890');
//  console.log(cleanedPhoneNumber('1-23.45a67gf89 0') === '1234567890');
//  console.log(cleanedPhoneNumber('11234567890') === '1234567890');
//  console.log(cleanedPhoneNumber('01234567890') === '0000000000');
//  console.log(cleanedPhoneNumber('34567890') === '0000000000');
//  console.log(cleanedPhoneNumber('fwfggeII12') === '0000000000');
//  console.log(cleanedPhoneNumber('123456789NaN') === '0000000000');
//  console.log(cleanedPhoneNumber('1234567890123456') === '0000000000');
//  console.log(cleanedPhoneNumber() === undefined);
//  console.log(cleanedPhoneNumber([]) === undefined);
//  console.log(cleanedPhoneNumber('1234567890', 5) === '1234567890');
// D:
//  Regex: let string = string.replace(/[^0-9]/g, '');
//  Strings,
// A:
//  1. If there's no arguments, or the first argument isn't a string, returned undefined
//  2. Replace any non digits from the arg string with an empty space ''
//  3. Declare 'badString' to '0000000000'
//  4. With the new string, if it's less than 10 digits, return 'badString'
//  5. If the new string is greater t han 10 digits, return 'badString'
//  6. If the new string is 11 digits:
//      If the first digit is '1', remove it and return the rest of the 10 digits
//        If not return 'badString'
//  7. Return new string
// C:

const cleanedPhoneNumber = function(userString) {
  if (!userString || (typeof userString !== 'string')) return undefined;

  let badReturn = '0000000000';
  userString = userString.replace(/[^0-9]/g, '');

  if ((userString.length < 10) || (userString.length > 11)) {
    return badReturn;
  }

  if (userString.length === 11) {
    return userString.at(0) === '1' ? userString.slice(1) : badReturn;
  }

  return userString;
};

console.log(cleanedPhoneNumber('1234567890') === '1234567890');
console.log(cleanedPhoneNumber('1-23.45a67gf89 0') === '1234567890');
console.log(cleanedPhoneNumber('11234567890') === '1234567890');
console.log(cleanedPhoneNumber('01234567890') === '0000000000');
console.log(cleanedPhoneNumber('34567890') === '0000000000');
console.log(cleanedPhoneNumber('fwfggeII12') === '0000000000');
console.log(cleanedPhoneNumber('123456789NaN') === '0000000000');
console.log(cleanedPhoneNumber('1234567890123456') === '0000000000');
console.log(cleanedPhoneNumber() === undefined);
console.log(cleanedPhoneNumber([]) === undefined);
console.log(cleanedPhoneNumber('1234567890', 5) === '1234567890');