let arr = [40, 10, 80, 20, 5, 60];
// maximum = 60;
// minimum = 5;
// the smallest Element in an  array is called minimum of array

//logic
/*
max find karte time max = arr[0] kiyas tha same idhar min=arr[0]karna hai
1. ek variable min banaye gai
2.initially usmai array ka first element store karegai
3.loop chalaye gai
4.har element ko current min se compare karegai
5.Agar current element chota hai toh min mai update kar denge
*/

//code
{
    let arr = [40, 10, 80, 20, 5, 60];
    let min = arr[0]
    for (let i = 0; i < arr.length; i++) {
        if(arr[i]<min){
            min = arr[i]
        }
        
    }
    console.log(min);
    
}

{
    let arr = [25, 10, 45, 5, 30, 15];
    let min = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]<min) {
            min=arr[i]
        }
        
    }
    console.log(min);
    
}
{
    let arr = [-20, -5, -100, -30, -10];
    let min = arr[0];
    for (let i = 0; i < arr.length; i++) {
    if(arr[i]<min){
     min=arr[i];
    }
    }
    console.log(min);
    
}

{
    //count frequency of minimum
    let arr = [10, 5, 20, 5, 30, 5];
    let min = arr[0]
    let count=0;
    for (let i =  0; i < arr.length; i++) {
        if(arr[i]<min){
            min = arr[i];
            count=1;
        }else if(arr[i]===min){
            count ++;
        }
        
    }
    console.log(min);
    console.log(count);
    
}

{
    let arr = [40, 20, 20, 10, 10, 10, 30];
    let min = arr[0]
    let count = 1;
    for (let i = 1; i < arr.length; i++) {
       if (arr[i]<min) {
        min=arr[i];
        count=1;
       }else if (arr[i]===min) {
        count++;
       }
        
    }
console.log(min);
console.log(count);

}

{
    //find second minimum
    let arr = [10, 50, 20, 5, 30];
    let min=Infinity;
    let secondMin=Infinity;
    for (let i = 0; i < arr.length; i++) {
       if (arr[i]<min) {
        secondMin=min;
         min=arr[i];
       }
       else if(arr[i]>min && arr[i]<secondMin){
        secondMin=arr[i];
       }
        
    }
    console.log(min);
    console.log(secondMin);
    
}
{
    let arr = [40, 10, 30, 5, 20, 2];
    let min = Infinity;
    let secondMin=Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]<min) {
            secondMin=min;
            min=arr[i];
        }else if (arr[i]>min && arr[i]<secondMin) {
            secondMin=arr[i]
        }
        
    }
    console.log(min);
    console.log(secondMin);
    
    
}

{
    let arr = [5, 5, 10, 10, 15];
    let min = Infinity;
    let secondMin=Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]<min) {
            secondMin=min;
            min=arr[i]
        }else if (arr[i]>min && arr[i]<secondMin) {
            secondMin=arr[i]
        }
        
    }
    console.log(min);
    console.log(secondMin);
}
{
    let arr = [-10, -50, -20, -5, -30];
    let min = Infinity;
    let secondMin=Infinity;
    for (let i = 0; i < arr.length; i++) {
       if (arr[i]<min) {
        secondMin=min;
        min=arr[i];
       }else if (arr[i]>min && arr[i]<secondMin) {
        secondMin=arr[i];
       }
        
    }
    console.log(min); //-50
    console.log(secondMin);//-30
    
}

{
    let arr = [5, 5, 5, 5];
    let min = Infinity;
    let secondMin = Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]<min) {
            secondMin=min;
            min=arr[i];
            
        }else if (arr[i]>min && arr[i]<secondMin) {
            secondMin=arr[i];
        }
        
    }
    console.log(min);
    if (secondMin===Infinity) {
        console.log("No second minimim found");
        
    }else{
        console.log(secondMin);
        
    }
    
}

{
    let arr = [20, 5, 10, 5, 30, 10, 5];
    let min = Infinity;
    let secondMin = Infinity;
    let count = 1;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]<min) {
            secondMin=min;
            min=arr[i];
            count=1;
        }else if (arr[i]>min && arr[i]<secondMin) {
            secondMin=arr[i]
                }else if (arr[i]===min) {
                    count++;
                }
        
    }
    console.log(min);
    console.log(secondMin);
    console.log(count);
    
}