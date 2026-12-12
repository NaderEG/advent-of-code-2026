const fs = require("fs");
const path = require("path");

const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8");

const grid = input
  .trim()
  .split(/\r?\n/)
  .map(line => line.split(''));
let squares = 0;
for(let row = 0; row < grid.length; row++) { 
    for(let col = 0; col < grid[row].length; col++) {
        if(grid[row][col] === '#') {
            let right = col + 1;
            let down = row + 1;
            
            while(right < grid[row].length && down < grid.length) {
                if(grid[row][right] == '#' && grid[down][col] == '#' && grid[down][right] == '#') {
                    squares++;
                }
                down++;
                right++;
            }
        }
    }
}

console.log(squares)