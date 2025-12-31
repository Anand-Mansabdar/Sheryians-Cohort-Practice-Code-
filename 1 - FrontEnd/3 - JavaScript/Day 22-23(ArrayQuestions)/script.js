let array = [1,2,3,4]

// for each
array.forEach(function(element){
    console.log(`forEach : ${element * 3}`) 
})

// map, filter, reduce
let m = array.map(function(ele){
    return (ele * 9)
})
console.log('Map : ', m)

let n = array.filter(function(ele){
    return ele % 2 == 0;
})
console.log("Filter : ", n)

let o = array.reduce(function(acc, ele){
    return acc * ele
}, 1)
console.log("Reduce : ",o);

// removing duplicates from an array
let arr = [1,2,3,4,5,1,2,3,4,5]
let uniqueArr = [...new Set(arr)]
console.log("Unique Array : ",uniqueArr)

// finding out the second largest number in array
let nums = [10,15,28,9,76,99,26,109,188,53,109,109,53]
let unique = [...new Set(nums)]
let sorted = unique.sort(function(a,b){
    return b - a
})
console.log("The second largest element is : ", sorted[1])

// shorthand property
console.log("The second largest element is : ",[...new Set(nums)].sort(function(a,b){
    return b-a
})[1])


// Reversing an array(nums) without the inbuilt function
// let nums = [10,15,28,9,76,99,26,109,188,53,109,109,53]
let reverse = []
for(let i=nums.length-1; i>=0; i--){
    reverse.push(nums[i])
}
console.log("The reversed array is : ", reverse)

// Finding the frequency of every element in an array(nums) i.e, 109 
let obj = {};
nums.forEach(function(ele){
    obj[ele] === undefined ? (obj[ele] = 1) : obj[ele]++;
})

console.log("The frequency of every element in the array is : ", obj)