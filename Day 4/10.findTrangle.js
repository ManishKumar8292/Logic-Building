// Equilateral Triangle
// Isosceles Triangle
// "Scalene Triangle";

const findTriangle = (a, b, c) => {
  if (a === b && b === c && c === a) {
    console.log("Equilateral Triangle");
  } else if (a === b || b === c) {
    console.log("Isosceles Triangle");
  } else {
    console.log("Scalene Triangle");
  }
};
findTriangle(10, 10, 10);
findTriangle(15, 10, 15);
findTriangle(15, 10, 18);
