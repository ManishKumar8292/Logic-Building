const para = "The javascript learner";

const generate = (str) => {
  let hashtag = "#";
  let words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    hashtag += words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return hashtag;
};

console.log(generate(para));
