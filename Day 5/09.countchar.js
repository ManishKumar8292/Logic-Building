const words = "MissIpii helloIs";

const CountChar = (str, char) => {
  str = str.toLowerCase();
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      if (str[i] === char) count += 1;
    }
  }
  return { char, count };
};
console.log(CountChar(words, "s"));
