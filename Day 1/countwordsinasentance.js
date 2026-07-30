const mypara = "this is a paragraph written by me. and it is very attracitive ";

const findLargestWord = (para) => {
  let words = para.split(" ");

  let large = words[0];

  for (let i = 0; i < words.length; i++) {
    if (large.length < words[i].length) {
      large = words[i];
    }
  }

  return large;
};
console.log(findLargestWord(mypara));
