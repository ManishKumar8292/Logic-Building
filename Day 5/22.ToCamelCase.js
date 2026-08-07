const ConvertToCamelCase = (str) => {
  str = str.toLowerCase().split(" ");

  let result = str[0].charAt(0).toLowerCase() + str[0].slice(1);

  for (let i = 1; i < str.length; i++) {
    result += str[i].charAt(0).toUpperCase() + str[i].slice(1);
  }
  return result;
};

console.log(ConvertToCamelCase("hello world"));
