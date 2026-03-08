const boxes = document.querySelectorAll(".box");
const gameInfo = document.querySelector(".game-info");
const newGameBtn = document.querySelector(".btn");

let currentPlayer;
let gameGrid;

const winningPositions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function initGame(){
    boxes.forEach((box) => {
        box.classList.remove("win");
    })
    currentPlayer = "X";
    gameGrid = ["","","","","","","","",""];
    boxes.forEach((box) => {
        box.innerText = "";
        box.style.pointerEvents = "all";
    })
    newGameBtn.classList.remove("active");
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}

initGame();

function swapTurn(){
    if(currentPlayer === "X"){
        currentPlayer = "O";
    }
    else{
        currentPlayer = "X";
    }
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}

boxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        handleClick(index);
    }) 
});

function handleClick(index){
    if(gameGrid[index] === ""){
        boxes[index].innerText = currentPlayer;
        gameGrid[index] = currentPlayer;
        boxes[index].style.pointerEvents = "none";
        swapTurn();
        checkGameOver();
    }
}

function checkGameOver(){
    let answer = ""; 
    
    winningPositions.forEach((subArr => {
        if(gameGrid[subArr[0]] === "X" && gameGrid[subArr[1]] === "X" && gameGrid[subArr[2]] === "X") {
            answer = "X";
            boxes.forEach((box) => {
                box.style.pointerEvents = "none";
            });
            subArr.forEach((box) => {
                boxes[box].classList.add("win");
            });
        }
        else if(gameGrid[subArr[0]] === "O" && gameGrid[subArr[1]] === "O" && gameGrid[subArr[2]] === "O") {
            answer = "O";
            boxes.forEach((box) => {
                box.style.pointerEvents = "none";
            });
            subArr.forEach((box) => {
                boxes[box].classList.add("win");
            });
        }
    }));

    if(answer != ""){
        gameInfo.innerText = `Winner Player - ${answer}`; 
        newGameBtn.classList.add("active");
        return;
    }

    let filledCount = 0;
    gameGrid.forEach((box) => {
        if(box !== "")
            filledCount++;
    });

    if(filledCount === 9){
        gameInfo.innerText = "Game Tied!";
        newGameBtn.classList.add("active");
    }
}

newGameBtn.addEventListener('click', initGame);