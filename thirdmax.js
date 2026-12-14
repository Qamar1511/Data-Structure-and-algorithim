var thirdMax = function (nums) {
    let max = -Infinity;
    let secondMax=-Infinity;
    let thirdMax=-Infinity;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i]===max || nums[i]===secondMax || nums[i]===thirdMax) {
            continue;
        }if (nums[i]>max) {
            thirdMax=secondMax;
            secondMax=max;
            max=nums[i];
        }else if (nums[i]>secondMax) {
            thirdMax=secondMax;
            secondMax=nums[i]
        }else if (nums[i]>thirdMax) {
            thirdMax=nums[i]
        }
        
    }
    // return thirdMax===-Infinity?max:thirdMax;
    // console.log(max);
    // console.log(secondMax)
    // console.log(thirdMax);
    return[max,secondMax,thirdMax]
    
}
let nums=[1,2,3,4,6,5,4,8,0,4,3,7]

let result = thirdMax(nums)
console.log(result);


