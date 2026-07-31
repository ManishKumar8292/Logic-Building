// Equilateral Triangle
// Isosceles Triangle
// "Scalene Triangle";

const findTrangle = (side1, side2, side3) => {
  if (side1 === side2 && side2 === side3 && side3 === side1) {
    return "Equilateral Triangle";
  } else if (side1 === side2 || side2 === side3) {
    return "Isosceles Triangle";
  } else {
    return "Scalene Triangle";
  }
};
console.log(findTrangle(10, 10, 10));
console.log(findTrangle(10, 13, 13));
console.log(findTrangle(19, 10, 13));
