let words = "the javaScript learner";

const hashTagGenretor = (str) => {
  let word = str.split(" ");
  let newStr = "#";

  for (let i = 0; i < word.length; i++) {
    newStr += word[i].charAt(0).toUpperCase() + word[i].slice(1);
  }

  console.log(newStr);
};
console.log(hashTagGenretor(words));
