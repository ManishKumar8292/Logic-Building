const arr = [1, 2, 3, 34, 4, "manish"];
const arr1 = [1, 3, 8, 87, "manish"];
const arr2 = [100, 25, 54, 675, 31, 1, 3, "manish"];

const findCommon = (arr1, arr2, arr3) => {
  let common = [];

  for (let i = 0; i < arr1.length; i++) {
    let foundInSecond = false;
    let foundInThird = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        foundInSecond = true;
        break;
      }
    }
    if (foundInSecond) {
      for (let k = 0; k < arr3.length; k++) {
        if (arr3[k] === arr1[i]) {
          foundInThird = true;
          break;
        }
      }
    }
    if (foundInSecond && foundInThird) {
      common.push(arr[i]);
    }
  }
  return common;
};
console.log(findCommon(arr, arr1, arr2));
