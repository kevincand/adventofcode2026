// Calcula distancia percorrida pelo caminho do robo;
import fs from 'node:fs';

const data = fs.readFileSync('./input_2_1.txt', 'utf8');

const roadColors = ['r','o','y','g','b','v'];

const objRoadColors = {}

const colors = roadColors.length;
let i = 0;

roadColors.map(color => {
    objRoadColors[color] = {
        [color] : colors,
        [roadColors[i + 1 < colors ? i + 1: i + 1 - colors ]] : 1,
        [roadColors[i + 2 < colors ? i + 2: i + 2 - colors]] : 2,
        [roadColors[i + 3 < colors ? i + 3: i + 3 - colors]] : 3,
        [roadColors[i + 4 < colors ? i + 4: i + 4 - colors]] : 4,
        [roadColors[i + 5 < colors ? i + 5: i + 5 - colors]] : 5,
    };
    i++;
});

let road = 0;
let ant = roadColors[0];

data.split("").map(color => {
    road += objRoadColors[ant][color];
    ant = color;
});

console.log(road);
