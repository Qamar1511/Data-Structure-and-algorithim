// The number whose reverse and original number is same is called pallindrome number like 121,1221,123321 etc
/*
Logic samjho
Palindrome check karne ke liye 3 steps hain:
1. Original number preserve karo.
2. Number reverse karo.
3. Original aur reverse compare karo.
*/
//Example: 121
let num = 121;
let temp = num;
let reverse = 0;
//Reverse banane ke liye wahi logic use hoga jo humne previous topic mein seekha:
let LastDigit = temp % 10;
reverse = reverse * 10 + LastDigit;
temp = Math.floor(temp / 10);
// Ab compare karenge:
// if (num === reverse) {
//     console.log("Palindrome");
// } else {
//     console.log("Not Palindrome");
// }

{
  //complete code
  let num = 121;
  let temp = num;
  let reverse = 0;
  while (temp > 0) {
    let LastDigit = temp % 10;
    reverse = reverse * 10 + LastDigit;
    temp = Math.floor(temp / 10);
  }
if (num === reverse) {
  console.log("Pallindrome number");
} else {
  console.log("not pallindrome");
}
}

{
    let num = 1331;
    let temp=num;
    let reverse=0;
    while (temp>0) {
        let LastDigit=temp%10;
        reverse=reverse*10+LastDigit;
       temp=Math.floor(temp/10) 
       
    }
    if (num===reverse) {
     console.log(num +" is a Pallindrome number");
     
 }else{

     console.log(num +" is a not Pallindrome number");
 }
}

{
    let num = 1234;
    let temp=num;
    let reverse=0;
    while (temp>0) {
        let LastDigit=temp%10;
        reverse=reverse*10+LastDigit;
        temp=Math.floor(temp/10)
    }
    if (num===reverse) {
        console.log(num +" Pallindrome");
        
    }else{
        console.log(num +" not pallindrome");
        
    }
}
{
    let num = 1001;
    let temp=num;
    let reverse=0;
    while (temp>0) {
        let LastDigit=temp%10;
        reverse=reverse*10+LastDigit;
        temp=Math.floor(temp/10)
        
    }
    if (num===reverse) {
        console.log("pallindrome");
        
        
    }else{
        console.log("not pallindrome");
        
    }
}
{
 let num = 12321;
 let temp=num;
 let reverse=0;
 while (temp>0) {
    let LastDigit=temp%10;
    reverse=reverse*10+LastDigit;
    temp=Math.floor(temp/10)
 }
 if (num===reverse) {
    console.log("pallindrome number");
    
 }else{
    console.log("not pallindrome");
    
 }
}