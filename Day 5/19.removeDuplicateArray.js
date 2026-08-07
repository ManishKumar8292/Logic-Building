const arr1 = [1, 2, 3, 1, 2, 3];

const removeDuplicate = (arr) => {
  const unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
};

console.log(removeDuplicate(arr1));
