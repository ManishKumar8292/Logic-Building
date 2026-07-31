let words = "racecar";

const isPalindrom = (str) => {
  let newStr = str.toLowerCase();
  reverStr = "";
  for (let i = newStr.length - 1; i >= 0; i--) {
    // console.log(str[i]);
    reverStr += newStr[i];
  }
  console.log(reverStr);

  return reverStr === newStr ? true : false;
};

console.log(isPalindrom(words));
