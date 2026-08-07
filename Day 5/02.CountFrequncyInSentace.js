const words = "Hello Manish manish";

const countFrequency = (str) => {
  str = str.toLowerCase();
  let frequency = {};
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      if (frequency[str[i]]) {
        frequency[str[i]] += 1;
      } else {
        frequency[str[i]] = 1;
      }
    }
  }

  return frequency;
};
console.log(countFrequency(words));
