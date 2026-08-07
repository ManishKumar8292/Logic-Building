let num1 = [1, 2, 3, 4, 9];
let num2 = [1, 2, 3, 4, 9];

const isEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
};

console.log(isEqual(num1, num2));
