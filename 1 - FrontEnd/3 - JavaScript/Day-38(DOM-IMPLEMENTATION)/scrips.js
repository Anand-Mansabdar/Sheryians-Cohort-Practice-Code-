let box = document.querySelector(".box");

box.addEventListener("click", () => {
    let boxColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    box.style.backgroundColor = boxColor;
    box.innerHTML = boxColor;
});


let arr = ["Anand", "Atharva", "Virat", "Rohit", "Dhoni", "Kohli", "Hardik", "Jadeja", "Bumrah", "Sharma"];

let num = Math.floor(Math.random() * arr.length);

console.log(arr[num]);