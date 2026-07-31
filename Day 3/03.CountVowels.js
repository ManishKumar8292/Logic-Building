const name = "manish  Kumar U";

const countVolwels = (str) => {
  let count = 0;
  let vowels = "aeiou";
  let str1 = str.toLowerCase();
  for (let i = 0; i < str1.length; i++) {
    // if (vowels.includes(str[i])) {
    //   count += 1;
    // }
    if (
      str1[i] === "a" ||
      str1[i] === "e" ||
      str1[i] === "i" ||
      str1[i] === "o" ||
      str1[i] === "u"
    ) {
      count += 1;
    }
  }
  return { count };
};
console.log(countVolwels(name));
