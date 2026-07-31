const word = "MissIpii helloI";

/* const count = (str, char) => {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i].toLowerCase() === char.toLowerCase()) {
      count += 1;
    }
  }
  return { char, count };
}; */

const count = (str, char) => {
  let count = 0;
  for (let ch of str) {
    if (char.toLowerCase() === ch.toLowerCase()) {
      count++;
    }
  }
  return { char: count };
};
console.log(count(word, "i"));
