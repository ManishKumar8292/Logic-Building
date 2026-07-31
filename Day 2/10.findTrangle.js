const findTriangle = (side1, side2, side3) => {
  if (side1 === side2 && side2 === side3) return "Equilateral Triangle";
  if (side1 === side2 || side2 === side3 || side3 == side1)
    return "Isosceles Triangle";
  return "Scalene Triangle";
};

console.log(findTriangle(10, 12, 12));
console.log(findTriangle(12, 12, 12));
console.log(findTriangle(15, 12, 19));
