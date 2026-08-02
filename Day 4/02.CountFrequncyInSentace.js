const words = "Hello Manish manish";

const frequency = (str) => {
  const word = str.toLowerCase();

  const freq = {};

  for (let i = 0; i <= word.length - 1; i++) {
    if (word[i] !== " ") {
      if (freq[word[i]]) {
        freq[word[i]] += 1;
      } else {
        freq[word[i]] = 1;
      }
    }
  }
  return freq;
};
console.log(frequency(words));
