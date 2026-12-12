function arrayDifference(arr1, arr2) {
  const counts = new Map();

  // скільки разів кожен елемент зустрічається у другому масиві
  for (const item of arr2) {
    counts.set(item, (counts.get(item) || 0) + 1);
  }

  const diff = [];
  for (const item of arr1) {
    const rem = counts.get(item) || 0;
    if (rem > 0) {
      counts.set(item, rem - 1); // "гасимо" один збіг
    } else {
      diff.push(item);
    }
  }

  return diff;
}

console.log(arrayDifference([1, 2, 2, 2, 3], [2, 3])); // [1, 2, 2]