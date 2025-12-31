function caller(fn){
    setTimeout(fn, 3000);
}


caller(function(){
    console.log("I am a callback function")
})

// Implementing our own customized map function
let arr = [1,2,3,4,5,6]

function map(array, fn){
    let newArr = []
    for (let i = 0; i < array.length; i++) {
        newArr.push(fn(arr[i]));
    }
    return newArr;
}

let ans = map(arr, function(element){
    return element + 2;
})


// Closure funcntion to create a counter
function counter(){
    let count = 0;
    return function(){
        count++;
        console.log(count)
    }
}

let counterFnc = counter();
counterFnc()
counterFnc()
counterFnc()
counterFnc()


// Implementing a function to limit how many times another function can be called
function limiter(fn , limit){
    let calls = 0
    return function(){
        if(calls<limit){
            calls++;
            fn();
        } else {
            console.log(`Limit exceeded as the specified limit was ${limit}`)
        }
    }

}

let functionLimiter = limiter(function(){
    console.log("hi")
}, 3)

functionLimiter()
functionLimiter()
functionLimiter()
functionLimiter()
functionLimiter()

// Creating a function with callback that executes it indefinitely
function runInfinitely(fn, time){
    setInterval(fn, time)
}

runInfinitely(function(){
    console.log("I am running....")
}, 2000)


function greet(greeting){
    return function(name){
        console.log(`${greeting} ${name} !!!`)
    }
}

let greetFn = greet("Welcome")
greetFn("Anand")



// Executing a function only once
function once(fn){
    let isExecuted = false;
    return function(){
        if(!isExecuted){
            isExecuted = true;
            fn();
        } else {
            console.warn("Already executed once")
        }
    }
}

let executingOnce = once(function(){
    console.log("Executed once")
})

executingOnce()
executingOnce()
executingOnce()
executingOnce()

// Function throttling
function throttle(fn,delay){
    let lastCall = 0;
    return function(){
        let current = Date.now();
        if(current - lastCall >= delay){
            lastCall = current;
            fn();
        }
    }
}

let newThrottle = throttle(function(){
    console.log("Will run in 2 seconds")
}, 2000)
newThrottle()
newThrottle()
newThrottle()