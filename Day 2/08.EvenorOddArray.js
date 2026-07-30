const array = [1, 2, 3, 34, 5, 4, 6, -9, -100];

const EvenorOdd = (arr) => {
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
console.log(EvenorOdd(array));
