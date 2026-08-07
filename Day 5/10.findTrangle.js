// Equilateral Triangle
// Isosceles Triangle
// "Scalene Triangle";

const findTriangle = (a, b, c) => {
  if (a == b && b == c) return "Equilateral Triangle";
  if (a == b || b == c || c == a) return "Isosceles Triangle";
  else return "Scalene Triangle";
};

console.log(findTriangle(10, 12, 10));
console.log(findTriangle(10, 10, 10));
console.log(findTriangle(10, 12, 15));
