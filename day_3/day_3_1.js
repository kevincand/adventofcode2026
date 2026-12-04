// Calcula quadrados contidos no mapa;
import fs from 'node:fs';

const data = fs.readFileSync('./input_3_1.txt', 'utf8');

const mapTree = [];
const mapLineTree = [];
const objMapTree = {};

let i = 0;
let j = 0;

[...data].map( p => {
    if(p === '#'){
        mapLineTree.push({i, j});
        if(!objMapTree[i]){
            objMapTree[i] = { [j]: true };
        } else {
            objMapTree[i][j] = true;
        }
    }else if(p ==='\n'){
        i++;
        j = -1;
        if(mapLineTree.length > 0)
            mapTree.push(mapLineTree.splice(0, mapLineTree.length));
    }
    j++;
});
/* desnecessario
if(mapLineTree.length > 0)
    mapTree.push(mapLineTree);
*/

//console.log(mapTree);
//console.log(objMapTree);

let squeres = 0;
let difLineTree;
let downLine;

function checkSquere(lineTree){
    for(let i = 0; i < lineTree.length; i++){
        for(let j = i + 1; j < lineTree.length; j++){
            difLineTree = lineTree[j].j - lineTree[i].j;
            downLine = difLineTree + lineTree[0].i;
            if(objMapTree[downLine]?.[lineTree[i].j] && objMapTree[downLine]?.[lineTree[j].j]){
                squeres++;
            }
            //console.log(difLineTree, i, j);
        }
    }
}

mapTree.map(lineTree =>{
    checkSquere(lineTree);
});

console.log('Square(s)=', squeres);