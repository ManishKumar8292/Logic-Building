const word = "MissIpii helloI";

const countChar = (sentance, char) => {
  let words = sentance.toLowerCase();
  let count = 0;
  for (let i = 0; i < words.length; i++) {
    if (words[i] === char) {
      count += 1;
    }
  }
  return { char, count };
};
console.log(countChar(word, "i"));
