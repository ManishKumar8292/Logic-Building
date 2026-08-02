const isPoerTwo = (num) => {
  let op = false;
  for (let i = 1; i <= num; i++) {
    if (2 ** i == num) {
      op = true;
    }
  }
  return op;
};
console.log(isPoerTwo(7));
console.log(isPoerTwo(6));
console.log(isPoerTwo(8));
console.log(isPoerTwo(4));
