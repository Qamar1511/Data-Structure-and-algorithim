//Logic
//to solve this problem we need to do two operations...

//A):- Modulus % operation --> Modulus % 10;

let num = 12345;
console.log(num%10);// 5

// %10 tell us the last digit of a number..

// B):- Math.floor(num/10)
let num1 = 123456;
num1=Math.floor(num/10);
console.log(num1);  //1234

//it removes the last digit
// Dono ko combine karo
// Har iteration mein:
// 1. Number ko 10 se divide karke last digit remove karenge.
// 2. Count increase karenge.
// 3. Jab number 0 ho jayega, loop stop ho jayega.

{
    let num = 12345;
    let count=0;
    while(num>0){
        num = Math.floor(num/10)
        count++;
    }
    console.log(count);
    
}
{
    let num = 9876;
    let count =0;
    while (num>0) {
        num=Math.floor(num/10);
        count++
    }
    console.log(count);
    
}
{
    let num =-12345;
    let count=0;
    while (num>0) {
        num=Math.floor(num/10)
        count++;
    }
    console.log(count);//0 because negative number is less then 0 so the loop will stop at first iteration without executing the code and the output will become 0;
    
}

//to handle negative numbers we use Math.abs, because it convert negative numbers into positive numbers
// example

console.log(Math.abs(-12345));//12345
{
    let num =-12345;
    num=Math.abs(num)
    let count=0;
    while(num>0){
        num=Math.floor(num/10);
        count++;
    }
    console.log(count);
    
}

{
    let num = -987654;
    num=Math.abs(num)
    let count = 0;
    while (num>0) {
        num=Math.floor(num/10);
        count++;
    }
    console.log(count);
    
}
{
    let num = 0;
num = Math.abs(num);

let count = 0;

if (num === 0) {
    count = 1;
} else {
    while (num > 0) {
        num = Math.floor(num / 10);
        count++;
    }
}

console.log(count);
}
// {
//     let num =prompt("Enter the value of num")
//     num=Math.abs(num)
//     let count=0;
//     if (num===0) {
//         count=1
//     }else{

//         while(num>0){
//             num=Math.floor(num/10)
//             count++
//         }
//     }
// console.log(count);


    
// }

{
let num = 10005;
num = Math.abs(num);

let count = 0;

if (num === 0) {
    count = 1;
} else {
    while (num > 0) {
        num = Math.floor(num / 10);
        count++; 
    }
}
console.log(count);

}

{
    let num = 100000;
    num = Math.abs(100000)
    let count = 0;
    if (num===0) {
        count=1;
    }else{
    while (num>0) {
        num=Math.floor(num/10);
        count++;
    }
    }
    console.log(count);
    
}
{
let num = 909090;
num=Math.abs(num)
let count=0;
if(num===0){
count=1;
}else{
while (num>0) {
    num=Math.floor(num/10)
    count++;
}
}
console.log(count);

}


//Agar humein original number 12345 bhi preserve karna ho aur digits bhi count karne hon, toh kya kar sakte hain?
//Agar humein original number 12345 bhi preserve karna ho aur digits bhi count karne hon, toh kya kar sakte hain?

{
let num=12345;
let temp = num;
let count =0;
temp=Math.abs(temp)
if (temp===0) {
    count=1;
}else{
while (temp>0) {
    temp=Math.floor(temp/10)
    count++;
}
}
console.log(count);
console.log(num);

}

{
let num = -98765;
let temp = num;
temp=Math.abs(temp)
let count=0;

if (temp===0) {
    count=1;
}else
{
while (temp>0) {
    temp=Math.floor(temp/10)
    count++;
    }
}
console.log(count);
console.log(num);

}

{
let num = -10005;
let temp=num;
temp=Math.abs(temp)
let count=0;
if (temp===0) {
    count=1;
}else{
while(temp>0){
temp=Math.floor(temp/10);
count++;
}
}
console.log(count);
console.log(num);

}