// ДЗ (Lec5): робота з arguments та замиканнями (closures)
function sumArguments() {
  let sum = 0;
  for (let i = 0; i < arguments.length; i++) {
    sum += arguments[i];
  }
  return sum;
}

function createStepCounter(initialValue = 0, step = 1) {
  let current = initialValue;
  return function next() {
    current += step;
    return current;
  };
}

console.log("sumArguments(5, 10, 15):", sumArguments(5, 10, 15)); // 30

const counter = createStepCounter(0, 1);
console.log("counter():", counter(), counter(), counter()); // 1 2 3