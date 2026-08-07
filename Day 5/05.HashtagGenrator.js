const para = "The javascript learner";

const generateHashTag = (str) => {
  let hashTag = "#";

  str = str.toLowerCase().trim().split(" ");

  for (let i = 0; i < str.length; i++) {
    hashTag += str[i].charAt(0).toUpperCase() + str[i].slice(1);
  }
  return hashTag;
};

console.log(generateHashTag(para));
