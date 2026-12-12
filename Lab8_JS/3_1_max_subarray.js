    function maxSubarraySum(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return 0;
  }

  let currentSum = arr[0];
  let maxSum = arr[0];

  for (let i = 1; i < arr.length; i++) {
    // Або продовжуємо поточний підмасив, або починаємо новий з arr[i]
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    if (currentSum > maxSum) {
      maxSum = currentSum;
    }
  }

  return maxSum;
}

console.log(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6 (підмасив [4, -1, 2, 1])