// Altera o caminho, reordenando as corer, para fazer o robo percorrer o maior caminho;
import fs from 'node:fs';

const data = fs.readFileSync('./input_2_1.txt', 'utf8');

const roadColors = ['r','o','y','g','b','v'];

const objRoadColors = {}

roadColors.map(color => objRoadColors[color] = 0);

data.split("").map(color => objRoadColors[color]++);

const colors = roadColors.length;
let position = colors - 1;
let road = objRoadColors[roadColors[0]] * colors;
let prox = colors - 1;

while(position > 0){
    if(objRoadColors[roadColors[position]] != 0){
        road += ( prox + (objRoadColors[roadColors[position]] - 1) * colors);
        //console.log(road, prox, objRoadColors[roadColors[position]]);
        prox = colors - 1;
    } else{
        prox--;
    }
    position--;
}

console.log(road);