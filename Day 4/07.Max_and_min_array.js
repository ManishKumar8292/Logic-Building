const nums = [2, 54, 567, 2, 3, 233, -9238, 543322];

const maxandmin = (arr) => {
  let min = arr[0];
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (max < arr[i]) {
      max = arr[i];
    }
    if (min > arr[i]) {
      min = arr[i];
    }
  }
  return { max, min };
};
console.log(maxandmin(nums));
