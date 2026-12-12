// Унарні оператори (1 операнд)
let x = 5;
const neg = -x;          // унарний мінус -> -5
const pos = +"42";       // унарний плюс (приведення до числа) -> 42
const inv = !false;      // логічне «НЕ» -> true
const bitNot = ~5;       // побітове «НЕ» -> -6
const typeStr = typeof x;// визначення типу -> "number"
x++;                     // постфіксний інкремент -> стає 6
--x;                     // префіксний декремент -> стає 5
const obj = { k: 1 };
const deleted = delete obj.k; // видалення властивості -> true
const v = void 0;        // повертає undefined

// Бінарні оператори (2 операнди)
const sum = 10 + 3;      // арифметичний -> 13
const mod = 10 % 3;      // остача від ділення -> 1
const eqStrict = 5 === "5"; // строге порівняння -> false
const eqLoose = 5 == "5";   // нестроге порівняння -> true
const andRes = true && false; // логічне «І» -> false
const orRes = null || "default"; // логічне «АБО» -> "default"
const bitAnd = 6 & 3;    // побітове «І» -> 2
const hasProp = "a" in { a: 10 }; // оператор in -> true

// Тернарний оператор (3 операнди: умова ? істина : хибність)
const score = 85;
const statusText = score >= 60 ? "Зараховано" : "Не зараховано";
console.log(statusText); // "Зараховано"
const poem = ["Нехай завжди буде сонце,"]
  .concat(
    ["Нехай завжди буде небо,"],
    ["Нехай завжди буде мама,"],
    ["Нехай завжди буду я."]
  )
  .join("\n");

console.log(poem);