let words = "racecar";

const IsPalindrom = (str) => {
  str = str.toLowerCase();

  let reverse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
  }
  return reverse === str ? true : false;
};

console.log(IsPalindrom(words));
