const words = "Hello Manish manish";

const findFrequency = (str) => {
  let word = str.toLowerCase();
  let frequecy = {};
  for (let i = 0; i < word.length; i++) {
    if (word[i] !== " ") {
      if (frequecy[word[i]]) {
        frequecy[word[i]] += 1;
      } else {
        frequecy[word[i]] = 1;
      }
    }
  }
  return frequecy;
};
console.log(findFrequency(words));
