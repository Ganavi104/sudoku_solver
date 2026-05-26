const board = document.getElementById("board");

let cells = [];

let visualMode = false;

// CREATE GRID
for(let i = 0; i < 81; i++){

    let input = document.createElement("input");

    input.type = "number";
    input.min = 1;
    input.max = 9;

    input.classList.add("cell");

    // HORIZONTAL BORDERS
    if(
        (i >= 18 && i <= 26) ||
        (i >= 45 && i <= 53)
    ){
        input.classList.add("row-border");
    }

    board.appendChild(input);

    cells.push(input);
}

// GET BOARD
function getBoard(){

    let grid = [];

    for(let i = 0; i < 9; i++){

        grid[i] = [];

        for(let j = 0; j < 9; j++){

            let value = cells[i * 9 + j].value;

            grid[i][j] = value ? parseInt(value) : 0;
        }
    }

    return grid;
}

// UPDATE BOARD
function updateBoard(grid){

    for(let i = 0; i < 9; i++){

        for(let j = 0; j < 9; j++){

            cells[i * 9 + j].value =
                grid[i][j] !== 0 ? grid[i][j] : "";
        }
    }
}

// VALIDATION FUNCTION
function isValid(grid, row, col, num){

    // ROW CHECK
    for(let x = 0; x < 9; x++){

        if(grid[row][x] === num){
            return false;
        }
    }

    // COLUMN CHECK
    for(let x = 0; x < 9; x++){

        if(grid[x][col] === num){
            return false;
        }
    }

    // 3x3 BOX CHECK
    let startRow = row - row % 3;
    let startCol = col - col % 3;

    for(let i = 0; i < 3; i++){

        for(let j = 0; j < 3; j++){

            if(
                grid[i + startRow][j + startCol] === num
            ){
                return false;
            }
        }
    }

    return true;
}

// FAST DFS + BACKTRACKING
function solve(grid){

    for(let row = 0; row < 9; row++){

        for(let col = 0; col < 9; col++){

            if(grid[row][col] === 0){

                for(let num = 1; num <= 9; num++){

                    if(isValid(grid, row, col, num)){

                        grid[row][col] = num;

                        if(solve(grid)){
                            return true;
                        }

                        // BACKTRACK
                        grid[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

// VISUALIZATION SOLVER
async function visualizeSolve(grid){

    for(let row = 0; row < 9; row++){

        for(let col = 0; col < 9; col++){

            if(grid[row][col] === 0){

                for(let num = 1; num <= 9; num++){

                    if(isValid(grid, row, col, num)){

                        grid[row][col] = num;

                        let currentCell =
                            cells[row * 9 + col];

                        currentCell.value = num;

                        currentCell.classList.add(
                            "current"
                        );

                        await sleep(5);

                        currentCell.classList.remove(
                            "current"
                        );

                        currentCell.classList.add(
                            "success"
                        );

                        if(await visualizeSolve(grid)){
                            return true;
                        }

                        // BACKTRACK
                        grid[row][col] = 0;

                        currentCell.value = "";

                        currentCell.classList.remove(
                            "success"
                        );

                        currentCell.classList.add(
                            "backtrack"
                        );

                        await sleep(1);

                        currentCell.classList.remove(
                            "backtrack"
                        );
                    }
                }

                return false;
            }
        }
    }

    return true;
}

// DELAY
function sleep(ms){

    return new Promise(resolve =>
        setTimeout(resolve, ms)
    );
}

// SOLVE BUTTON
async function solveSudoku(){

    let grid = getBoard();

    // FAST MODE
    if(!visualMode){

        if(solve(grid)){

            updateBoard(grid);

            alert("Sudoku Solved!");

        }else{

            alert("No Solution Exists!");
        }

    }

    // VISUAL MODE
    else{

        if(await visualizeSolve(grid)){

            alert("Sudoku Solved!");

        }else{

            alert("No Solution Exists!");
        }
    }
}

// RESET BUTTON
function clearBoard(){

    cells.forEach(cell => {

        cell.value = "";

        cell.classList.remove(
            "current",
            "success",
            "backtrack"
        );
    });
}

// SAMPLE PUZZLE
function loadExample(){

    let sample = [

        [5,3,0,0,7,0,0,0,0],
        [6,0,0,1,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],

        [8,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],

        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ];

    updateBoard(sample);
}

// MODE BUTTONS
function enableVisualMode(){

    visualMode = true;

    alert("Visualization Mode Enabled");
}

function enableFastMode(){

    visualMode = false;

    alert("Fast Mode Enabled");
}