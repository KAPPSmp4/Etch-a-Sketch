const canvas = document.querySelector("#sketchBoard");

for(i = 0; i < 256 ; i++){
const square = document.createElement("div");
square.classList.add("square")
canvas.appendChild(square)
}