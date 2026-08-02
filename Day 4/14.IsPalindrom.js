let words = "racecar";

const IsPalindrom = (str) => {
  let reverse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
  }
  return reverse === str ? "Palindrom" : "Not Palindrom";
};

console.log(IsPalindrom(words));
