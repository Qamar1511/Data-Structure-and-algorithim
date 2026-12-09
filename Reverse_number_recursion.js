/*
Pehle do operators yaad karo:
- % 10 → last digit deta hai.
- Math.floor(n / 10) → last digit remove karta hai.
*/
let n = 1234;
console.log(n % 10);
console.log(Math.floor(n / 10));
// Step 1: Normal reverse ka logic
/*
1234 % 10 = 4
123 % 10 = 3
12 % 10=2;
1 %10 = 1
Ab in digits ko reverse order mein combine karna hai.
*/
//Recursion ka logic
{
    function reverseNumber(n,reverse=0){
    if (n===0) {
        return reverse;
    }
    let LastDigit = n%10;
    reverse=reverse*10+LastDigit;
    return reverseNumber(Math.floor(n/10), reverse)

}
console.log(reverseNumber(1234));
}

{
    function reverseNumber(n, reverse=0){
        if (n===0) {
            return reverse;
        }
        let LastDigit=n%10;
        reverse=reverse*10+LastDigit;
        return reverseNumber(Math.floor(n/10), reverse)
    }
    console.log(reverseNumber(4567));
    
}
{
    function reverseNumber(n,reverse=0){
        if(n==0){
            return reverse;
        }
        let LastDigit= n % 10;
        reverse=reverse*10+LastDigit;
        return reverseNumber(Math.floor(n/10),reverse)
    }
    function handleReverse(n){
        let sign = n<0?-1:1;
        let result = reverseNumber(Math.abs(n))
        return result*sign;

    }
    console.log(handleReverse(-450));
    console.log(handleReverse(1234));
    console.log(handleReverse(120));
    
}


