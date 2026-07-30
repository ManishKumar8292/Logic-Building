const word = "Manish";

const countVowels = (str) => {
  let word = str.trim().toLowerCase();
  let count = 0;
  for (let i = 0; i <= word.length - 1; i++) {
    if (
      word[i] === "a" ||
      word[i] === "e" ||
      word[i] === "i" ||
      word[i] === "o" ||
      word[i] === "u"
    ) {
      count += 1;
      console.log(word[i]);
    }
  }
  return count;
};
console.log(countVowels(word));
