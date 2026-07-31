const numbers = [1, 2, 3, 34, 5, 4, 6, -9, -100];

const findMaxandMin = (arr) => {
  let min = arr[0];
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (min > arr[i]) {
      min = arr[i];
    }
    if (max < arr[i]) {
      max = arr[i];
    }
  }
  return { max, min };
};
console.log(findMaxandMin(numbers));
