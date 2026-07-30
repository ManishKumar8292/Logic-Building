const findMax = (arr) => {
  let min = arr[0];
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return { min, max };
};

const numbers = [1, 2, 3, 4, 5, 6, -1, 0];

console.log(findMax(numbers));
