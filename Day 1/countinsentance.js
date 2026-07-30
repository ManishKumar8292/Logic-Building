const sentance = "coding program";

const countstr = (str) => {
  let frequency = {};
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char[i] !== "") {
      if (frequency[char]) {
        frequency[char] += 1;
      } else {
        frequency[char] = 1;
      }
    }
  }
  return frequency;
};
console.log(countstr(sentance));
