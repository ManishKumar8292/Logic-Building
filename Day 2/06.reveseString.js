let string = "Hello Manish";

const reverseWords = (str) => {
  let revse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revse += str[i];
  }
  return revse;
};

console.log(reverseWords(string));
