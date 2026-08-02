const nums = [2, 54, 567, 2, 3, 233, -9238, 543322];

const FindEvenOdd = (arr) => {
  let even = [];
  let odd = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      even.push(arr[i]);
    } else {
      odd.push(arr[i]);
    }
  }
  return { even, odd };
};
console.log(FindEvenOdd(nums));
