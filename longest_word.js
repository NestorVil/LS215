function longestSentence(text) {
  let sentences = text.match(/[^.!?]+[.!?]/g)
    .map(sentence => sentence.trim());

  let relevantSentence = sentences.sort((firstSentence, secondSentence) => {
    return secondSentence.length - firstSentence.length;
  })[0];

  let wordsInSentence = relevantSentence.match(/[^ .!?]+/g);

  console.log(relevantSentence);
  console.log(`The longest sentence has ${wordsInSentence.length} words`);

}

longestSentence(longText);