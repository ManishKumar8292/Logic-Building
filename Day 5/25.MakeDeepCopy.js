let user = {
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA",
  },
};

const makeDeepCopy = (obj) => {
  if (typeof obj !== "object" || obj === null) return obj;
  let clone = {};

  for (let key in obj) {
    clone[key] = makeDeepCopy(obj[key]);
  }
  return clone;
};
let copyObj = makeDeepCopy(user);
console.log(copyObj);
