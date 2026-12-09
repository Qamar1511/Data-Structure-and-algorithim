//it is a programming technique where a function call itself repeatedly unit  a condition satisfy
/**
 Simple example: Socho tum kisi se kehte ho:
- 5 print karo.
- Phir 4 print karo.
- Phir 3 print karo.
- Phir 2 print karo.
- Phir 1 print karo.
- Stop.
 */
// in recursion
function PrintNumber(n) {
  if (n == 0) {
    //base case if n==1 ; stop the recursion
    return;
  }
  console.log(n);
  PrintNumber(n - 1); //function calls itself again
}
PrintNumber(5);
//yaad rakho: Har recursion mein Base Case hona bahut zaroori hai. Agar base case nahi hoga toh function infinitely call hota rahega aur stack overflow ho sakta ha

{
  //Practice Question 1
  function show(n) {
    if (n == 0) {
      //base case
      return;
    }
    console.log(n);
    show(n - 1); //functions calls itself
  }
  show(4);
}
{
  function show(n) {
    if (n == 0) {
      return;
    }
    console.log("before " + n);
    show(n - 1);
    console.log("after " + n);
  }
  show(3);
}
{
  //     Concept: Sum of 1 to n
  // Maan lo humein 1 + 2 + 3 + 4 + 5 calculate karna hai.
  // Hum recursion se ise aise likh sakte hain:
  function Sum(n) {
    if (n == 0) {
      return 0;
    }
    return n + Sum(n - 1);
  }
  console.log(Sum(5));
  /*
  Dry run

  sum(5) = 5 + sum(4)
         = 5 + 4 + sum(3)
         = 5 + 4 + 3 + sum(2)
        = 5 + 4 + 3 + 2 + sum(1)
        = 5 + 4 + 3 + 2 + 1 + sum(0)
  */
  //Jab sum(0) aata hai, toh base case ke according 0 return hota hai.
  /*
sum(0) = 0
sum(1) = 1 + 0 = 1
sum(2) = 2 + 1 = 3
sum(3) = 3 + 3 = 6
sum(4) = 4 + 6 = 10
sum(5) = 5 + 10 = 15
  */
}
{
  function calculate(n) {
    if (n === 0) {
      return 0;
    }

    return n + calculate(n - 1);
  }

  console.log(calculate(4));
  /*
  dry run
  cal(5)=5 + cal(4)
  cal(4)=4 + cal(3)
  cal(3)=3 + cal(2)
  cal(2)=2 + cal(1)
  cal(1)=1 + cal(0)
  cal(0)=0 + cal(0)
//Jab sum(0) aata hai, toh base case ke according 0 return hota hai.
  cal(0)=0
  cal(1)=1+0=1
  cal(2)=2+1=3
  cal(3)=3+3=6
  cal(4)=4+6=10
  cal(5)=5+10=15
  */
}
// Ek important baat: Recursion mein calls neeche jaati hain (5 → 4 → 3 → 2 → 1 → 0), lekin calculation wapas aate waqt hoti hai (0 → 1 → 3 → 6 → 10 → 15).
{
  // Practice Question
  function multiply(n) {
    if (n == 1) {
      return 1;
    }
    return n * multiply(n - 1);
  }
  console.log(multiply(4));
  /**
     multiply 4 = 4 * multiply(3)
     multiply 3 = 3 * multiply(2)
     multiply 2 = 2 * multiply(1)
     multiply 1 = 1 
    //base case hit
    multiply(1)=1
    multiply(2)=2*1=2
    multiply(3)=3*2=6
    multiply(4)=4*6=24
     */
}
{
  // Factorial of a Number
  function Factorial(n) {
    if (n == 1) {
      return 1;
    }
    return n * Factorial(n - 1);
  }
  console.log(Factorial(5));
  /*
    //dry run
    //calling phase
    factorial(5)= 5 * factorial(4)
    factorial(4)= 4 * factorial(3)
    factorial(3)= 3 * factorial(2)
    factorial(2)= 2 * factorial(1)
    factorial(1)= 1 //base case hit
    //returning phase
    factorial(1)=1
    factorial(2)=2*1=2
    factorial(3)=3*2=6
    factorial(4)=4*6=24
    factorial(5)=5*24=120
    */
}
{
  // 1. Fibonacci Series
  // Fibonacci series mein har next number, pichhle do numbers ka sum hota hai.
  // 0, 1, 1, 2, 3, 5, 8, 13, 21
  // Har number = previous two numbers ka sum
  /*
  Example:
- 0, 1 se start.
- 0 + 1 = 1
- 1 + 1 = 2
- 1 + 2 = 3
- 2 + 3 = 5
   */

  function Fibonacci(n) {
    if (n <= 1) {
      return n;
    }
    return Fibonacci(n - 1) + Fibonacci(n - 2);
  }
  console.log(Fibonacci(5));
}
{
  function Fibonacci(n) {
    if (n <= 1) {
      return n;
    }
    return Fibonacci(n - 1) + Fibonacci(n - 2);
  }
  console.log(Fibonacci(4));
  //dry run
  //calling stage
  /*
   */
}
{
  function Fibonacci(n) {
    if (n <= 1) {
      return n;
    }
    return Fibonacci(n - 1) + Fibonacci(n - 2);
  }
  console.log(Fibonacci(6));
  //dry run
  //calling stage
  /*
Fibonacci(6)
= Fibonacci(5) + Fibonacci(4)

Fibonacci(5)
= Fibonacci(4) + Fibonacci(3)

Fibonacci(4)
= Fibonacci(3) + Fibonacci(2)

Fibonacci(3)
= Fibonacci(2) + Fibonacci(1)

Fibonacci(2)
= Fibonacci(1) + Fibonacci(0)

//base cases
Fibonacci(1) = 1
Fibonacci(0) = 0

//returning stage
Fibonacci(2) = 1
Fibonacci(3) = 2
Fibonacci(4) = 3
Fibonacci(5) = 5
Fibonacci(6) = 8
 */
}
{
  function reverseString(str) {
    if (str.length <= 1) {
      return str;
    }
    return str[str.length - 1] + reverseString(str.slice(0, -1));
    //str[str.length-1] ->print last character of string,str.slice(0,-1)->remove last character of string
  }
  console.log(reverseString("Qamar"));
  /*
    reverseString("Qamar")
= "r" + reverseString("Qama")

= "r" + "a" + reverseString("Qam")
= "r" + "a" + "m" reverseString("Qa")
= "r" + "a" + "m"+"a" reverseString("Q")
= "r" + "a" + "m"+"a" +"Q"
ramaQ

    */
}
{
    function reverseString(str) {
        if (str.length<=1) {
            return str;
        }
        return str[str.length-1]+reverseString(str.slice(0,-1))
    }
    console.log(reverseString("Hello"));
    /*
    //Calling phase:
    reverseString("Hello")
    "o" + reverseString("Hel")
    "o" + "l" + reverseString("He")
    "o" + "l" + "l" + "e" + reverseString("H")
    "o" + "l" + "l" +"e"+"H"
    olleH
    */
   
    
}