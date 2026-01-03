const canvas = document.querySelector("#sketchBoard");

// creates the initial grid
for(i = 0; i < 256 ; i++){
const square = document.createElement("div");
square.classList.add("square");
canvas.appendChild(square);
}

// function that creates new Grid
function newGrid(numSquares) {
    totalSquares = numSquares * numSquares;
    canvas.replaceChildren();

    for(i = 0; i < totalSquares; i++){
    const square = document.createElement("div");
    square.classList.add("square");
    square.setAttribute("style", `width: ${480 / numSquares}px; height: ${480 / numSquares}px;`)
    
    canvas.appendChild(square);
    }
}

// handles the hovering
canvas.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("square") && e.button == 0 && e.buttons == 1) {
        e.target.classList.add("sketched");
    }
})

// handles the initial click and disables drag
canvas.addEventListener("mousedown", (e) => {
    if (e.target.classList.contains("square")) {
        e.target.classList.add("sketched");
        e.preventDefault();
    }
})

// button press
const btn = document.querySelector("#numSquare");

btn.addEventListener("click", (e) => {
    const num = prompt("?x?");
    if (num == 0) {
        alert("Don't be silly :3");
    } else if (num <= 100) {
        newGrid(num);
    } else {
        alert("Too difficult...");
    }
})