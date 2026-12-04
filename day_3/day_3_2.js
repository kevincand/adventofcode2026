// Calcula quadrados contidos no mapa em qualquer rotação;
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

//console.log(mapTree);
//console.log(objMapTree);

let squeres = 0;
let difLineTree;
let downLine;

let difTree_i;
let difTree_j;

let tree_3_i;
let tree_3_j;

let tree_4_i;
let tree_4_j;

function checkDiagonal(tree){
    mapTree.map(lineTree => {
        lineTree.map( tree_2 => {
            let i = tree_2.i;
            let j = tree_2.j;
            //console.log(i, j, tree_2)
                if(i > tree.i && j > tree.j){
                    difTree_i = i - tree.i;
                    difTree_j = j - tree.j;
                    tree_3_i = tree.i + difTree_j;
                    tree_3_j = tree.j - difTree_i;
                    tree_4_i = i + difTree_j;
                    tree_4_j = j - difTree_i;

                    if(objMapTree[tree_3_i]?.[tree_3_j] && objMapTree[tree_4_i]?.[tree_4_j]){
                        squeres++;
                    }
                }
        });
    });
}

function checkSquere(lineTree){
    for(let i = 0; i < lineTree.length; i++){
        for(let j = i + 1; j < lineTree.length; j++){
            difLineTree = lineTree[j].j - lineTree[i].j;
            downLine = difLineTree + lineTree[0].i;
            if(objMapTree[downLine]?.[lineTree[i].j] && objMapTree[downLine]?.[lineTree[j].j]){
                squeres++;
            }
        }
        checkDiagonal(lineTree[i]);
    }
}

mapTree.map(lineTree =>{
    checkSquere(lineTree);
});

console.log('Square(s)=', squeres);