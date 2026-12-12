 const fs = require("fs");
const path = require("path");

const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8");

const grid = input
  .trim()
  .split(/\r?\n/)
  .map(line => line.split(''));
let squares = 0;
for(let col = 0; col < grid[0].length; col++) { 
    for(let row = 0; row < grid.length; row++) {
        if(grid[row][col] == '#') {
            for(let col2 = col+1; col2 < grid[0].length; col2++) { 
                for(let row2 = row; row2 < grid.length; row2++) {
                    if(grid[row2][col2] == '#') {
                        let hor_diff = col2-col
                        let vert_diff = row-row2
                        if(row + hor_diff >= grid.length || row2 + hor_diff >= grid.length || col + vert_diff >= grid[row].length || col2 + vert_diff >= grid[row].length) {
                            continue;
                        }
                        if(grid[row + hor_diff][col + vert_diff] == '#' && grid[row2 + hor_diff][col2 + vert_diff] == '#') {
                            squares++;
                        }
                    }
                }
            }
        }
    }
}

console.log(squares)