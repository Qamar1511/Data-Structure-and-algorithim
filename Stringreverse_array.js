/*
Is problem mein 3 steps honge:
1. String ko array mein convert karna — split("")
2. Array ko Two Pointer technique se reverse karna.
3. Array ko wapas string banana — join("")
*/
//Step 1: String ko Array mein convert karna

let str = "HELLO";

let arr = str.split("");

console.log(arr);
/*
Step 2: Two Pointer Technique
Two Pointer mein hum do variables use karte hain:
- left → array ke starting index par.
- right → array ke last index par.
*/
//Swap ka matlab dono values ki positions exchange karna.
// let temp = arr[left];
// arr[left] = arr[right];
// arr[right] = temp;
// Uske baad:
// left++;
// right--;
// Ye process tab tak chalega jab tak left < right hai.
{
  let str = "CODE";
  let arr = str.split("");

  let left = 0; //C first index
  let right = arr.length - 1; //E  last index
}
{
  let str = "HELLO";
  let arr = str.split("");
  let left = 0;
  let right = str.length - 1;
  let temp = arr[left];
  arr[left] = arr[right];
  arr[right] = temp;
  /**
   * Isko step-by-step samjho:
1. temp = arr[left] → H temporarily save ho gaya.
2. arr[left] = arr[right] → H ki jagah O aa gaya.
3. arr[right] = temp → O ki jagah H aa gaya.
   */
  left++;
  right--;
}
{
  let str = "HELLO";
  let arr = str.split("");
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
  let result = arr.join("");
  console.log(result);
}
{
  let str = "JAVASCRIPT";
  let arr = str.split("");
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
  let result = arr.join("");
  console.log(result);
}
{
  let arr = [10, 20, 30, 40, 50, 60];
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
  console.log(arr);
}
{
  let str = "LEVEL";

  let left = 0;
  let right = str.length - 1;
  let isPallindrome=true;

  while (left<right) {
    if(str[left]!==str[right]){
        isPallindrome=false;
        break;
    }
        
    left++;
    right--;
    }
    if (isPallindrome) {
        console.log("pallindrome");
        
    }else{
        console.log("not Pallindrome");
        
    }
  }

