const word = "Manish Hello";

const reverseWord = (str) => {
  let reverse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverse += word[i];
  }
  return reverse;
};

console.log(reverseWord(word));
