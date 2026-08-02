const sentance = "Manish is very";

const countVowels = (words) => {
  let count = 0;
  const vowels = "aeiou";
  const senta = sentance.toLocaleLowerCase();
  for (let i = 0; i < senta.length; i++) {
    // if (vowels.includes(senta[i])) {
    //   count += 1;
    // }
    if (
      senta[i] === "a" ||
      senta[i] === "e" ||
      senta[i] === "i" ||
      senta[i] === "o" ||
      senta[i] === "u"
    ) {
      count += 1;
    }
  }
  return count;
};

console.log(countVowels(sentance));
