// Calcula distancia percorrida pelo caminho do robo;
import fs from 'node:fs';

const data = fs.readFileSync('./input_2_1.txt', 'utf8');

const path = data.split("");

const roadColors = ['r','o','y','g','b','v'];

let road = 0;
let position = 0;

path.map(color => {
    if(color == roadColors[position]){
        road += roadColors.length;
    }else {
        while(roadColors[position] != color){
            position++;
            road++;
            if(position == roadColors.length)
                position = 0;
        }
    }
});

console.log(road);
