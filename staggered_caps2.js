"use strict";

const staggeredCase = (words) => {
  let timeToSwap = true;
  let newStr = '';

  for (let chara of words) {
    if (/[^a-zA-Z]/.test(chara)) {
      newStr += chara;
      continue;
    }
    if (timeToSwap) {
      newStr += chara.toUpperCase();
    } else {
      newStr += chara.toLowerCase();
    }

    timeToSwap = !timeToSwap;
  }

  console.log(newStr);
};

staggeredCase('I Love Launch School!');        // "I lOvE lAuNcH sChOoL!"
staggeredCase('ALL CAPS');                     // "AlL cApS"
staggeredCase('ignore 77 the 444 numbers');    // "IgNoRe 77 ThE 444 nUmBeRs"