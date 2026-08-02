let num1 = [1, 2, 3, 4, 9];
let num2 = [1, 2, 3, 4, 9];

const FindWEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;

  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr2[j] === arr1[i]) return true;
    }
  }
};
console.log(FindWEqual(num1, num2));
