const para = "This is very attractive Place";

const findtLargest = (str) => {
  let words = para.split(" ");
  let largest = words[0];
  for (let i = 0; i < words.length; i++) {
    if (largest.length < words[i].length) {
      largest = words[i];
    }
  }
  return largest;
};
console.log(findtLargest(para));
