"use strict";

const letterCaseCount = function(letters) {
  const letterObj = {
    lowercase: letters.match(/[a-z]/g)?.length || 0,
    uppercase: letters.match(/[A-Z]/g)?.length || 0,
    neither: letters.match(/[^a-zA-Z]/g)?.length || 0,
  };

  console.log(letterObj);
};

letterCaseCount('abCdef 123');  // { lowercase: 5, uppercase: 1, neither: 4 }
letterCaseCount('AbCd +Ef');    // { lowercase: 3, uppercase: 3, neither: 2 }
letterCaseCount('123');         // { lowercase: 0, uppercase: 0, neither: 3 }
letterCaseCount('');            // { lowercase: 0, uppercase: 0, neither: 0 }