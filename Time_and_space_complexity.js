//Time complexity-> how much time a program take to execute , when its input size is increased is called time complexity
//space complexity-> how much memory is consumed while executing a program when its input size increased

//example
let arr =[1,2,3,4,5,6]
console.log(arr[0]);

// is code mai arr mai 5 elements hai pr ham sirf 1st element access kar reha hai, if ismai 5000 element hote but access sirf 1 karte toh time tab bhi constant rehata 
// that,s why iski time complexity hai O(1)

//O(1)--> Constant time complexity

//example 2

let arr1 = [1,2,3,4,5]
for(let i=0; i<arr.length; i++){
    console.log(arr1[i]);
    
}
// yaha 5 elements hai toh loop 5 time chalega 
//  10 elements hote toh loop 10 time chalta 
//  1000 elements hote toh loop 1000 time chalta 

//matlab input size ke sath operations bhi increase hoo reha hai --> toh iski time complexity liner hai

//O(n)--> Linear time complexity
