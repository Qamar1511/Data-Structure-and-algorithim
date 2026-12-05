{let arr = [10,25,5,80,40];
let max = arr[0];               
for (let i = 0; i < arr.length; i++) {
    if (arr[i]>max) {
        max=arr[i];
    }
    
}
console.log(max);
}
//Dry Run;
/* 
Iteration    	Current element  	max	    Kya hua?
Start	                10	             10	   Initial value
1	                    25	             25	    25 > 10
2	                    5	             25	    5 < 25
3	                    80	             80	    80 > 25
4	                    40	             80	    40 < 80 
*/


//Question 2
{
let array = [15,8,45,22,9,7,31]
let maximum=array[0]

for (let i = 0; i < array.length; i++) {
    if (array[i]>maximum) {
        maximum=array[i]
    }
    
}
console.log(maximum);}


//question 3
{
    let array = [-50, -10, -100, -5, -30];
    let max = array[0]
    for (let i = 0; i < array.length; i++) {
        if (array[i]>max) {
            max=array[i];
        }
        
    }
    console.log(max);
    
}

//question
{

let array = [10, 50, 20, 50, 30, 50];
let max = array[0]
let count = 1;

for (let i = 0; i < array.length; i++) {
    if (array[i]>max) {
        max=array[i] 
        count= 1;
    }else if(array[i]===max){
        count ++;
    }
}
console.log(max);
console.log(count);

}

//question
{
    let arr=[10,50,20,80,30,60];
    let max = -Infinity;
    let secondMax = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]>max) {
            secondMax=max;
            max=arr[i]
        }else if(arr[i]>secondMax && arr[i]<max){
            secondMax=arr[i]
        }
        
    }
  console.log(max);
  console.log(secondMax);
  
}
{
    //question-->Find max and second max
    let arr = [50, 50, 50, 50];
    let max = -Infinity;
    let secondMax = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]>max) {
            secondMax=max;
            max=arr[i]
        }else if(arr[i]>secondMax && arr[i]<max){
            secondMax=arr[i];
        }
    }
    console.log(max);
    if (secondMax===-Infinity) {
        console.log("No secoondmax found");
        }
        else{

            console.log(secondMax);
        }
    
    
    
}

//question
{
    let arr = [10, 10, 5, 5];
    let max = -Infinity;
    let secondMax = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]>max) {
            secondMax=max;
            max=arr[i]
            
        }else if(arr[i]>secondMax && arr[i]<max)
        {
            secondMax=arr[i]
        }
        
    }
    console.log(max);
    console.log(secondMax);
}

{
    // Write code to find the maximum and distinct second maximum. Don't change the logic we have learned.

    let arr = [-10, -50, -2, -30, -5];
    let max = -Infinity;
    let secondMax = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]>max) {
            secondMax=max;
            max=arr[i]
        }
            else if(arr[i]>secondMax && arr[i]< max){
            secondMax=arr[i]       
        }
    }
    console.log(max);
    console.log(secondMax);
    
}

{
    let arr=[7];
    let max = -Infinity;
    let secondMax = -Infinity;
    for (let i = 0; i < arr.length; i++) {
            if(arr[i]>max){
                secondMax=max;
                max=arr[i]
            }
    }
    console.log(max);
    if(secondMax===-Infinity){
        console.log("There is no second max")
    }else{

        console.log(secondMax);
    }
    
}

{
    let arr = [20, 40, 40, 10, 60, 60, 30];
    let max = -Infinity;
    let secondMax = -Infinity;
    let count=0;
    for (let i = 0; i < arr.length; i++) {
       if (arr[i]>max) {
        secondMax=max;
        max=arr[i]
        count=1;
       }else if(arr[i]>secondMax && arr[i]<max){
        secondMax=arr[i]
       }else if(arr[i]===max){
        count++
       }
        
    }
    console.log(max);
    console.log(secondMax);
    console.log(count);
    
}

{
    let arr = [50, 50, 40, 60, 60, 60, 40];
    let max=-Infinity;
    let secondMax=-Infinity;
    let count =0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i]>max){
            secondMax=max;
            max=arr[i];
            count=1;
        }else if(arr[i]>secondMax && arr[i]<max){
            secondMax=arr[i]
        }else if(arr[i]===max){
            count++;
        }
        
    }
    console.log(max);
    console.log(secondMax);
    console.log(count);
    
}