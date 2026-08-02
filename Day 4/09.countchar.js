const words = "MissIpii helloIs";

const countChar = (str, char) => {
  let word = str.toLocaleLowerCase();
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (word[i] === char) {
      count += 1;
    }
  }
  return count;
};
console.log(countChar(words, "s"));
