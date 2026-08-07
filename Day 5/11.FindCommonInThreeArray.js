const arr1 = [1, 2, 3, 34, 4, "manish"];
const arr2 = [1, 3, 8, 87, "manish"];
const arr3 = [100, 25, 54, 675, 31, 1, 3, "manish"];

const findCommonArray = (a, b, c) => {
  let common = [];
  for (let i = 0; i < a.length; i++) {
    let foundIntwo = false;
    let foundInThird = false;
    for (let j = 0; j < b.length; j++) {
      if (a[i] === b[j]) {
        foundIntwo = true;
        break;
      }
    }
    if (foundIntwo) {
      for (let k = 0; k < c.length; k++) {
        if (c[k] === a[i]) {
          foundInThird = true;
          break;
        }
      }
    }

    if (foundInThird && foundIntwo) {
      common.push(a[i]);
    }
  }
  return common;
};
console.log(findCommonArray(arr1, arr2, arr3));
