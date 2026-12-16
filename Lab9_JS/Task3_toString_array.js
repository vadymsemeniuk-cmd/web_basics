// Завдання 3 ("чорна скринька"): toString() для об'єкта та масиву
const plainObj = {};
const sampleArray = [1, 2, 3];

// 1. ({}).toString() викликає Object.prototype.toString -> "[object Object]"
console.log("({}).toString():", plainObj.toString());

// 2. sampleArray.toString() викликає Array.prototype.toString (join(",")) -> "1,2,3"
console.log("[1, 2, 3].toString():", sampleArray.toString());

// 3. Отримання "[object Array]" для масиву через Object.prototype.toString.call(arr)
function formatAsObjectArray(arr) {
  return Object.prototype.toString.call(arr);
}

console.log("Object.prototype.toString.call([1, 2, 3]):", formatAsObjectArray(sampleArray));
console.log("Object.prototype.toString.call([]):", formatAsObjectArray([]));