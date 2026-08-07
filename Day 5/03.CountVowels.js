const sentance = "Manish is very";

const countVowels = (str) => {
  const vowels = "aeiou";
  str = str.toLowerCase();
  let count = 0;
  let char = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      if (vowels.includes(str[i])) {
        count += 1;
        char += str[i];
      }
    }
  }
  return { count, char };
};
console.log(countVowels(sentance));
