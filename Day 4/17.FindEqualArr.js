let num1 = [1, 2, 3, 4, 9];
let num2 = [1, 2, 3, 4, 9];

const IsEqualArray = (arr1, arr2) => {
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        return true;
      } else {
        return false;
      }
    }
  }
};

console.log(IsEqualArray(num1, num2));
