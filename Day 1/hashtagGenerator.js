let sentance = "the   javascript ";

const hashtagGenrator = (str) => {
  const words = str.trim().split(" ");
  console.log(words);

  if (str.trim() === "" || str.length >= 280) {
    return false;
  }
  let hashtag = "#";
  for (let i = 0; i <= words.length - 1; i++) {
    hashtag += words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return hashtag;
};
console.log(hashtagGenrator(sentance));
