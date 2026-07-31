const numbers = [1, 2, 3, 4, 5, 6, 7, 9, 0, 1, 2, 3];

const countElement = (arr) => {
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

console.log(countElement(numbers));
