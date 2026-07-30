const countArrElement = (arr) => {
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

const numbers = [1, 2, 3, 4, 767, 98, 56, 9, 32, "manish", "manish"];

const countedArr = countArrElement(numbers);
console.log(countedArr);
