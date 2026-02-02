"use strict";

// P:
//  Input: A sentence string
//  Output: A string, with every occurance of a 'number word'
//    converted to its corresponding digit
//  'Number word' means like 'zero', 'one', 'two'...
//   Every time I encounter ^, replace it with the corresponding digit
// Questions:
//  Will the argument always be a string?
//  What to do if it isn't?
//  What to do ifthere are no instances of a 'number word'
// E:
// console.log(wordToDigit(123) === undefined);
// console.log(wordToDigit('Please call me at five five five one two three four. Thanks.'));
//  Should bring back "Please call me at 5 5 5 1 2 3 4. Thanks."
// console.log(wordToDigit('Hi') === 'Hi');
// D:
//  Keep an object of the associated 'number word' and its respective number
// {'zero': 0, 'one': 1}
// str.replace(wordImLookingFor, (word) => numberWord[word]);
//
// A:
//  1. Create 'numberWords' as an object holding the number pairs
//  2. Create the regex that has any of the possibilities
//  3. If I find any that matches the regex, replace it with
//    the respective pair

const wordToDigit = function(sentence) {
  const numberWords = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
  };
  const regex = new RegExp(/\b(one|two|three|four|five|six|seven|eight|nine)\b/, 'gi');

  sentence = sentence.replace(regex, (word) => numberWords[word.toLowerCase()]);

  console.log(sentence);
};

wordToDigit('The weight is done.');