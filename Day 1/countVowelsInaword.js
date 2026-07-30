const word = "manish";

/* const countVowels = (word) => {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (
      word[i] === "A" ||
      word[i] === "E" ||
      word[i] === "I" ||
      word[i] === "O" ||
      word[i] === "U" ||
      word[i] === "a" ||
      word[i] === "e" ||
      word[i] === "i" ||
      word[i] === "o" ||
      word[i] === "u"
    ) {
      count += 1;
    }
  }

  return count;
}; */

const countVowels = (str) => {
  let count = 0;
  for (let char of str.toLowerCase()) {
    if ("aeiou".includes(char)) {
      count++;
    }
  }

  return count;
};
console.log(countVowels(word));
