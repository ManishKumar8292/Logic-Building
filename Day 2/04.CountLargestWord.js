const para = "This is very attractive Place";

const findLarge = (str) => {
  let word = str.split(" ");
  let large = word[0];
  for (let i = 0; i < word.length; i++) {
    if (word[i].length > large.length) {
      large = word[i];
    }
  }
  return large;
};
console.log(findLarge(para));
