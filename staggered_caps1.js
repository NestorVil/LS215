"use strict";

const staggeredCase = (words) => {
  words = [...words].reduce((total, chara, idx) => {
    total += [chara.toUpperCase(), chara.toLowerCase()][idx % 2];
    return total;
  }, '');

  console.log(words);
};

staggeredCase('I Love Launch School!');        // "I LoVe lAuNcH ScHoOl!"
staggeredCase('ALL_CAPS');                     // "AlL_CaPs"
staggeredCase('ignore 77 the 4444 numbers');   // "IgNoRe 77 ThE 4444 nUmBeRs"