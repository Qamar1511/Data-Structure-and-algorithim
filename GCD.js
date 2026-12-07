let a = 20;
let b = 30;
let gcd = 1;
for (let i = 1; i <= a && i <= b; i++) {
  if (a % i === 0 && b % i === 0) {
    gcd = i;
  }
}
console.log(gcd);
//Lcm find karne ka formula = lcm(a,b)=(a*b)/gcd(a,b)
{
  let a = 12;
  let b = 18;
  let gcd = 1;
  for (let i = 1; i <= a && i <= b; i++) {
    if (a % i === 0 && b % i === 0) {
      gcd = i;
    }
  }
  console.log(gcd);
  let lcm = (a * b) / gcd;
  console.log(lcm);
}
//through iteration the gcd for smaller number is okay, but for larger number it is not efficient
//Ek algorithm hota hai Euclidean Algorithm, jo GCD bahut efficiently find karta hai.
/*
Iteration se GCD nikal sakte hain, aur tumhara current code mathematically correct hai. 👍

Lekin problem efficiency ki hai.

Example:
- Tumhara current approach: 1 se lekar smaller number tak loop chala sakta hai.
- Euclidean Algorithm: baar-baar remainder (%) use karta hai aur problem ko bahut chhota karta jata hai.
Example: GCD of 48 and 18
Euclidean Algorithm:
1. 48 % 18 = 12
2. 18 % 12 = 6
3. 12 % 6 = 0
Jab remainder 0 ho jaye, toh last non-zero divisor GCD hota hai.
GCD = 6
*/

{
  let a = 56;
  let b = 42;
  console.log(a % b);
  //Ab Euclidean Algorithm ka next step:
  //   a=b;
  //   b=remainder;
  a = 42;
  b = 14;
  console.log(a % b);
  //   Ab remainder 0 aa gaya, iska matlab GCD = 14.
}
{
  //now solve
  let a = 56;
  let b = 42;
  while (b !== 0) {
    let remainder = a % b;
    a = b;
    b = remainder;
  }
  console.log("gcd " + a);
}
{
  let a = 48;
  let b = 18;
  while (b !== 0) {
    let remainder = a % b;
    a = b;
    b = remainder;
  }
  console.log(a);
}
{
  let a = 24;
  let b = 36;
  let c = a;
  let d = b;

  // Find GCD using Euclidean Algorithm
  // Find LCM using GCD

  while (d !== 0) {
    let remainder = c % d;
    c = d;
    d = remainder;
  }
  let lcm = (a * b) / c;
  console.log("GCD:", c);
  console.log("LCM:", lcm);
}
{
  let a = 15;
  let b = 0;
  let c = a;
  let d = b;
  while (d !== 0) {
    //loop will not execute because d==0
    let remainder = c % d;
    c = d;
    d = remainder;
  }
  let lcm = (a * b) / c;
  console.log("gcd " + c); //15
  console.log("lcm " + lcm);
}
{
  let a = 36;
  let b = 48;
  let c = a;
  let d = b;
  while (d !== 0) {
    let remainder = c % d;
    c = d;
    d = remainder;
  }
  let lcm = (a * b) / c;
  console.log(c);
  console.log(lcm);
}
{
  let a = 56;
  let b = 98;
  let c = a;
  let d = b;
  while (d !== 0) {
    let remainder = c % d;
    c = d;
    d = remainder;
  }
  let lcm = (a * b) / c;
  console.log(c);
  console.log(lcm);
}
{
  let a = 72;
  let b = 120;
  let c = a;
  let d = b;
  while (d !== 0) {
    let remainder = c % d;
    c = d;
    d = remainder;
  }
  lcm = (a * b) / c;
  console.log(c);
  console.log(lcm);
}
{
  let a = -24;
  let b = 36;
  a = Math.abs(a);
  let c = a;
  let d = b;
  while (d !== 0) {
    let remainder = c % d;
    c = d;
    d = remainder;
  }
  lcm = (a * b) / c;
  console.log(c);
  console.log(lcm);
}
{
  let a = -15;
  let b = -25;
  a=Math.abs(a)
  b=Math.abs(b)
  let c= a;
  let d= b;
  while (d!==0) {
    let remainder=c%d;
    c=d;
    d=remainder;
  }
  let lcm = a*b/c
  console.log(c);
  console.log(lcm);
  
}
{
    function findGCD(a, b) {
    let remainder = a%b;
    a=b;
    b=remainder;
}
console.log(findGCD(48,18));

}