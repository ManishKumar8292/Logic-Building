const nums = [2, 54, 567, 2, 3, 233, -9238, 543322];

const EvenOdd = (arr) => {
  let odd = [];
  let even = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      even.push(arr[i]);
    } else {
      odd.push(arr[i]);
    }
  }
  return { odd, even };
};
console.log(EvenOdd(nums));
