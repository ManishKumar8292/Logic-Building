const arr1 = [1, 2, 3, 1, 2, 3];

const removeDuplicateElement = (arr) => {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
};
console.log(removeDuplicateElement(arr1));
