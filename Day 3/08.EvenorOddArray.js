const numbers = [1, 2, 3, 34, 5, 4, 6, -9, -100];

const EvenandOdd = (arr) => {
  let Even = [];
  let Odd = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      Even.push(arr[i]);
    } else {
      Odd.push(arr[i]);
    }
  }
  return { Even, Odd };
};
console.log(EvenandOdd(numbers));
