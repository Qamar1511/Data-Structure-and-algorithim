// question
// Question: Remove dublicates from an array
// Given an unsorted array, remove duplicate elements while maintaining the original order.
let arr = [4, 2, 4, 5, 2, 3, 5, 1];
let result = [];
for (i = 1; i < arr.length; i++) {
  if (!result.includes(arr[i])) {
    result.push(arr[i]);
  }
}
console.log(result);
// - includes() checks whether an element exists.
// - push() adds an element to the array.
// includes() use karne wale approach mein har element ke liye result array search hota hai.
// - Time Complexity: \(O(n^2)\) worst case.
// - Space Complexity: \(O(n)\).
{
  let arr = [4, 2, 4, 5, 2, 3, 5, 1];
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  console.log(result);
  // !result.includes(arr[i])
  //     Iska matlab hai: agar current element result ke andar nahi hai, tabhi if execute hoga.

  // Example:
  // - First 4 → present nahi hai → add.
  // - 2 → present nahi hai → add.
  // - Next 4 → already present hai → skip.
  //   Complexity
  // - Time: \(O(n^2)\) worst case.
  // - Space: \(O(n)\).
}
{
  let arr = [1, 2, 2, 3, 1, 4, 3];
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  console.log(result);
}
{
  let arr = [5, 5, 2, 8, 2, 9, 8, 1, 5, 9];
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  console.log(result);
}
{
  let arr = [10, 20, 10, 30, 20, 40, 50, 30, 60, 10];
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  console.log(result);
}
{
  let arr = [0, -1, 5, 0, -1, 3, 5, -2, 3, -2];
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  console.log(result);
}
{
  let arr = [7, 3, 7, 0, 3, -1, 0, 7, 5, -1, 5, 9];
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  console.log(result);
}

//Advance Questions
{
  let arr = [4, 2, 7, 4, 9, 2, 5, 7, 3, 9, 1, 5];
  //- Unique elements ka array banao.
  // - Total unique elements count print karo.
  // - Total duplicate occurrences count print karo.
  let result = [];
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    } else {
      count++;
    }
  }
  console.log("unique number " + result);
  console.log("Dublicate numbers count " + count);
  console.log("unique numbers count " + result.length);
}
{
  let arr = [2, 3, 2, 5, 3, 2, 7, 5, 3, 7, 7, 7];

  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }

  for (let i = 0; i < result.length; i++) {
    let count = 0;

    for (let j = 0; j < arr.length; j++) {
      if (result[i] === arr[j]) {
        count++;
      }
    }

    console.log(result[i] + " appears " + count + " times");
  }
}

//Using set method
//JavaScript mein Set ek built-in data structure hai jo sirf unique values store karta hai.
// Agar tum same value multiple times add karoge, toh Set uski duplicate copy store nahi karega.
/*
- new → naya object create karta hai.
- Set() → unique values store karne wala object banata hai.
- arr → jis array ki values Set mein daalni hain. */
{
  let arr = [2, 4, 2, 5, 4, 7, 5];
  let result = [
    ...new Set(arr),
  ]; /* ... is a spread operator that are used to expand the value which are inside the set..
  Set() operator is inbuild method in js that are used to remove dublicate values
  new is a keyword that creates new object in js.
  []is used to collect that values into new array
  */
  console.log(result);
}
{
  let arr = [5, 2, 5, 8, 2, 9, 8, 1, 3, 1];
  let result = [...new Set(arr)]
  console.log(result);
  console.log(result.length);
  
}
{
  let arr = [10, 20, 10, 30, 40, 20, 50, 30, 60, 40];
  let result=[...new Set(arr)]
  console.log(result);
  console.log(result.length);
  
}
{
  let arr = [0, -1, 5, 0, -1, 3, 5, -2, 3, -2, 8];
  let result=[...new Set(arr)]
  console.log(result);
  console.log(result.length);
  
}
{
  let arr = ["apple", "banana", "apple", "mango", "banana", "grapes", "kiwi", "mango"];
  let result = [...new Set(arr)]
  console.log(result);
  console.log(result.length);
  
}
{
  let arr = [10, "apple", 20, "apple", 10, true, false, true, 20, "banana", false];
  let result=[...new Set(arr)]
  console.log(result);
  console.log(result.length);
  
}