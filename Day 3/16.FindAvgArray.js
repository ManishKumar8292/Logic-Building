let numbers = [4, 3, 6, 7, 5, 9];

const AvgArray = (arr) => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  let avg = sum / arr.length;
  return avg.toFixed(2);
};
console.log(AvgArray(numbers));
console.log(AvgArray([4, 7, 9, 5]));
