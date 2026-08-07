const ids = [3, 4, 5, 6, 7, 3, 246, 4, 5];

const countArrayElements = (arr) => {
  const count = {};
  for (let i = 0; i < arr.length; i++) {
    if (count[arr[i]]) {
      count[arr[i]] += 1;
    } else {
      count[arr[i]] = 1;
    }
  }
  return count;
};

console.log(countArrayElements(ids));
