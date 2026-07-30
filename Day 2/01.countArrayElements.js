const arr = [1, 2, 3, 4, 5, 6, 7, 8, 2, 3, 2, 1, 3, 4, 6, 7, 8];

const countArrayELement = (arr) => {
  let count = {};
  for (let i = 0; i < arr.length; i++) {
    if (count[arr[i]]) {
      count[arr[i]] += 1;
    } else {
      count[arr[i]] = 1;
    }
  }
  return count;
};
console.log(countArrayELement([1, 1, 1, 0, 0, 0, 0, 0]));
