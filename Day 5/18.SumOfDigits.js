let numbers = 123321;

const sumOfDigits = (num) => {
  num = num.toString();
  let sum = 0;
  for (let i = 0; i < num.length; i++) {
    sum += Number(num[i]);
  }
  return sum;
};

console.log(sumOfDigits(numbers));
