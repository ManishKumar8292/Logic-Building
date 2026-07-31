let words = "the javaScript learner";

const generateHashTag = (sentance) => {
  let sent = sentance.split(" ");
  let hashTag = "#";
  for (let i = 0; i < sent.length; i++) {
    hashTag += sent[i].charAt(0).toUpperCase() + sent[i].slice(1);
  }
  return hashTag;
};

console.log(generateHashTag(words));
