// let a = 10
// let b = '10'

// if(a===b){
//     console.log("true")
// } else {
//     console.log("false");
// }

let units = Number(prompt("Enter the number of units"))
let cost;

if(units > 100){
    cost = units * 10;
    console.log(cost);
} else if(units >50 && units < 100){
    cost = units * 8;
    console.log(cost);
} else {
    console.log(units*5);
}