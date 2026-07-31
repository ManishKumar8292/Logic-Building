const para = "This is very attractive Place";

const findLargestWord = (sentance) => {
  let sent = sentance.split(" ");
  console.log(sent);
  let large = sent[0];
  for (let i = 0; i < sent.length; i++) {
    if (sent[i].length > large.length) {
      large = sent[i];
    }
  }
  return large;
};

console.log(findLargestWord(para));
