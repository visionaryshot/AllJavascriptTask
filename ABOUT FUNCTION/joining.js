function combineAndSort(array1, array2) {
  // Step 1: Create a new empty array
  let combined = [];

  // Step 2: Add items from the first array
  for (let i = 0; i < array1.length; i++) {
    combined.push(array1[i]);
  }

  // Step 3: Add items from the second array
  for (let j = 0; j < array2.length; j++) {
    combined.push(array2[j]);
  }
c
  // Step 4: Sort the combined array
  for (let a = 0; a < combined.length; a++) {
    for (let b = a + 1; b < combined.length; b++) {
      if (combined[a] > combined[b]) {
        // Swap if out of order
        let temp = combined[a];
        combined[a] = combined[b];
        combined[b] = temp;
      }
    }
  }

  // Step 5: Return the sorted array
  return combined;
}

// Example usage:
let result = combineAndSort(["o34, 44, 55,", "34"], ["101", "202"]);
console.log(result); // Output: ["apple", "banana", "grape", "orange"]
