const para = "This is very attractive Place";

const findLargest = (str) => {
  str = str.split(" ");
  let largest = str[0];

  for (let i = 0; i < str.length - 1; i++) {
    if (largest.length < str[i].length) {
      largest = str[i];
    }
  }

  return largest;
};
console.log(findLargest(para));
