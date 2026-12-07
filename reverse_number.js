// Isme 3 operations use honge
// Step 1: Last digit nikalna
// % 10 se last digit milta hai.
let num = 1234;
let digit = num % 10;

console.log(digit); // 4
// Step 2: Reverse number banana
let Reverse = 0;
Reverse = Reverse * 10 + digit;
// Step 3: Last digit remove karna
num = Math.floor(num / 10);

/*
3. Complete dry run
Input: 1234

Initial values:
let num = 1234;
let temp = num;
let reverse = 0;


Iteration	temp	digit (% 10)	reverse
1	        1234	    4	            4
2	        123	        3	            43
3	        12	        2	            432
4	        1	        1	            4321

Loop khatam hone par temp = 0 aur reverse = 4321.
*/

{
  let num = 1234;
  let temp = num;
  let reverse = 0;
  while (temp > 0) {
    let digit = temp % 10; //countd last digit
    reverse =
      reverse * 10 + digit; /*0*10+4=4; 4*10+4=43; 43*10+2=432; 432*10+1=4321 */
    temp = Math.floor(temp / 10); // removes last digit
  }
  console.log("orignial number " + num);
  console.log("reverse number " + reverse);
}
{
  // Question 1: 5678 ko reverse karo.
  let num = 5678;
  let temp = num;
  let reverse = 0;
  while (temp > 0) {
    let LastDigit = temp % 10;
    reverse = reverse * 10 + LastDigit;
    temp = Math.floor(temp / 10);
  }
  console.log(reverse);
}
{
  let num = 1200;
  let temp = num;
  let reverse = 0;
  while (temp > 0) {
    let LastDigit = temp % 10;
    reverse = reverse * 10 + LastDigit;
    temp = Math.floor(temp / 10);
  }
  console.log(reverse); //21 because in js the value of number is 21 not 0021
}
{
  let num = -1234;
  let temp = num;
  temp = Math.abs(temp);
  let reverse = 0;
  while (temp > 0) {
    let LastDigit = temp % 10;
    reverse = reverse * 10 + LastDigit;
    temp = Math.floor(temp / 10);
  }
  if (num < 0) {
    reverse = -reverse;
  }
  console.log(reverse);
}
{
  let num = 0;
  let temp = num;
  let reverse = 0;
  while (temp > 0) {
    //loop will not run because temp =0 not greater then
    let LastDigit = temp % 10;
    reverse = reverse * 10 + LastDigit;
    temp = Math.floor(temp / 10);
  }
  console.log(reverse);
}
{
  let num = 10020;
  let temp = num;
  let reverse = 0;
  while (temp > 0) {
    let LastDigit = temp % 10;
    reverse = reverse * 10 + LastDigit;
    temp = Math.floor(temp / 10);
  }
  console.log(reverse); //2001 because in js 02001 is not number
}
{
  let num = 12345;
  // let temp=num;
  let reverse = 0;
  while (num > 0) {
    let LastDigit = num % 10;
    reverse = reverse * 10 + LastDigit;
    num = Math.floor(num / 10);
  }
  console.log(reverse);
}
{
  let num = 9876;
  let temp = num;
  let reverse = 0;
  while (temp > 0) {
    let LastDigit = temp % 10;
    reverse = reverse * 10 + LastDigit;
    temp = Math.floor(temp / 10);
  }
  console.log(num);
  console.log(temp);
  console.log(reverse);
}

  {
    let num = -1200;
    let temp = num;
    temp = Math.abs(temp);
    let reverse = 0;
    while (temp > 0) {
      let LastDigit = temp % 10;
      reverse = reverse * 10 + LastDigit;
      temp = Math.floor(temp / 10);
    }
    if (num < 0) {
      reverse = -reverse;
    }
    console.log(reverse);
  }

{
    let num = 1534236469;
    let temp = num;
    temp = Math.abs(temp);
    let reverse = 0;
    while (temp > 0) {
      let LastDigit = temp % 10;
      reverse = reverse * 10 + LastDigit;
      temp = Math.floor(temp / 10);
    }
    if (num < 0) {
      reverse = -reverse;
    }
    console.log(reverse);
  }
/* JavaScript Number vs 32-bit Integer
- JavaScript Number 32-bit integer tak limited nahi hota.
- Lekin 32-bit signed integer ki maximum value 2,147,483,647 hoti hai.
- 1534236469 ka reverse 9646324351 hoga, jo 32-bit limit cross karta hai.*/
