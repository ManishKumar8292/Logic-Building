const sentance = "Hello";

const countwords = (str) => {
  let frequncy = {};

  for (let i = 0; i <= str.length - 1; i++) {
    if (str[i] !== " ") {
      if (frequncy[str[i]]) {
        frequncy[str[i]] += 1;
      } else {
        frequncy[str[i]] = 1;
      }
    }
  }

  return frequncy;
};
console.log(countwords(sentance));
