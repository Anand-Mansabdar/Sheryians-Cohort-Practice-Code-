// Storing values in array using loops
let arr = new Array(20)

for(let i=0; i<arr.length; i++){
    arr[i] = i+1;
}

console.log(arr)

// Printing 'hello world' in 3 ways
console.log("Hello world")
console.error("Hello world")
console.warn("Hello world")

// performing arithemetic operations
console.log(35 * 2 - (10/2) + 7)

// Logging datatypes
console.log(typeof("123")) // string
console.log(typeof(123))   // number
console.log(typeof(true))  // boolean
console.log(typeof(null))  // object

// swaaping variables using arrays
let a = 10;
let b = 20;
console.log(`Before swapping : a = ${a} and b = ${b}`);
[a, b] = [b, a];
console.log(`After swapping : a = ${a} and b = ${b}`);


console.groupCollapsed("Grouping names")
      console.groupCollapsed("Inner group");
      console.log("Group1")
      console.log("Group2")
      console.groupEnd();
      console.log("Anand")
      console.log("atharva")
      console.log("Virat")
      console.log("Rohit")
console.groupEnd()


// Objects
const obj = {
    name : "Anand", 
    age : 20, 
    city : "Hyderabad", 
    country : "India",
    isStudent : true,
    hobbies : ["Reading", "Coding", "Playing"],
};

obj.age = 21;
console.log(obj)

// Type conversion
let num = "50";
console.log(num)
console.log(Number(num))
console.log(+num)
console.log(parseInt(num))

let str = "Javascript"
console.log(str.includes("script"))


// reduce method
let numbers = [10, 20, 30, 40, 50]
console.log(numbers.reduce((accumulator, current) => {
    return accumulator + current
}, 0))

// loop in reverse
for(let i=10; i>=0; i--){
    console.log(i)
}

console.log("multiple of 3 :")
let multiple = 3
while(multiple <= 30){
    console.log(multiple)
    multiple += 3
}

let number = 1;
let sum = 0;
for(let i=1; i<=100; i++){
    sum += i
}
console.log("Sum of 1 to 100 is :", sum)

let word = "JavaScript"
for (const letter of word) {
    console.log(letter)
}


