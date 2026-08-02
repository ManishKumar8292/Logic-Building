let numbers = 123321;

const sumOfDigits = (nums) => {
  if (nums < 0) return "Please pass a positive numbers";
  let num = nums.toString();
  let sum = 0;
  for (let i = 0; i < num.length; i++) {
    sum += Number(num[i]);
  }
  return sum;
};
console.log(sumOfDigits(numbers));
console.log(sumOfDigits(-12));
