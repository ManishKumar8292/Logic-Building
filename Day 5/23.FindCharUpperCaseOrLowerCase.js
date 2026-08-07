const findUpperCaseOrLowerCase = (str) => {
  for (let i = 0; i <= str.length; i++) {
    if (str[i] >= "a" && str[i] <= "z") {
      return "Lower Case";
    }
    if (str[i] >= "A" && str[i] <= "Z") {
      return "Upper Case";
    }
  }
};
console.log(findUpperCaseOrLowerCase("v"));
