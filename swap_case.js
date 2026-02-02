"use strict";

const swapCase = (words) => {
  let newStr = [...words].reduce((total, chara) => {
    if (chara === chara.toLowerCase()) {
      total += chara.toUpperCase();
    } else {
      total += chara.toLowerCase();
    }
    return total;
  }, '');

  console.log(newStr);
};

swapCase('CamelCase');              // "cAMELcASE"
swapCase('Tonight on XYZ-TV');      // "tONIGHT ON xyz-tv"