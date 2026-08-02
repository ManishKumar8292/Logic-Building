const arr = [1, 2, 3, 34, 4, "manish"];
const arr1 = [1, 3, 8, 87, "manish"];
const arr2 = [100, 25, 54, 675, 31, 1, 3, "manish"];

const findCommon = (a, b, c) => {
  let common = [];
  for (let i = 0; i < a.length; i++) {
    let foundInTwo = false;
    let foundInThird = false;

    for (let j = 0; j < b.length; j++) {
      if (a[i] === b[j]) {
        foundInTwo = true;
        break;
      }
    }
    if (foundInTwo) {
      for (let k = 0; k < c.length; k++) {
        if (a[i] === c[k]) {
          foundInThird = true;
        }
      }
    }
    if (foundInTwo && foundInThird) {
      common.push(a[i]);
    }
  }
  return common;
};
console.log(findCommon(arr, arr1, arr2));
