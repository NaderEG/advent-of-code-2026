#include <fstream>
#include <sstream>
#include <string>
#include <stdexcept>
#include <iostream>
#include <map>

std::string readFile(const std::string& filename) {
    std::ifstream file(filename);

    if (!file.is_open()) {
        throw std::runtime_error("Failed to open file: " + filename);
    }

    std::stringstream buffer;
    buffer << file.rdbuf();

    return buffer.str();
}

int calc_distance(char curr, char target) {
    // roygbv
    std::map<char, int> scores = {
        {'r', 0},
        {'o', 1},
        {'y', 2},
        {'g', 3},
        {'b', 4},
        {'v', 5}
    };
    int result = scores[target] - scores[curr];
    
    return result <= 0 ? result + 6 : result; 
}

int main() {
    std::string path = readFile("input.txt");
    char curr = 'r';
    int distance = 0;

    std::map<char, int> scores = {
        {'r', 0},
        {'o', 0},
        {'y', 0},
        {'g', 0},
        {'b', 0},
        {'v', 0}
    };

    for(char c : path) {
        scores[c]++;
    }
    std::string sorted_path = "";
    for (char signal : {'r', 'v', 'b', 'g', 'y', 'o'}) {
        sorted_path += std::string(scores[signal], signal);
    }

    for(char c : sorted_path) {
        distance += calc_distance(curr, c);
        curr = c;
    }
    std::cout << distance << std::endl;
}
