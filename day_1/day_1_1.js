// Multiplica os três números que mais se repetem na lista;
import fs from 'node:fs';

const data = fs.readFileSync('./input_1_1.txt', 'utf8');

const list = data.trim().split(/\r?\n/).map(Number);

const objHash = {};

const listHash = [];

for(let i=0; i < list.length; i++){
    if(!listHash.includes(list[i])){
        listHash.push(list[i]);
        objHash[list[i]] = 1; 
    }
    else {
        objHash[list[i]]+= 1;
    }
}

const topList = ['L','L','L'];
objHash['L'] = 0;

for(let i=0; i < listHash.length; i++){
    if(objHash[listHash[i]] > objHash[topList[0]]){
        topList[2] = topList[1];
        topList[1] = topList[0];
        topList[0] = listHash[i];
    } else if(objHash[listHash[i]] > objHash[topList[1]]){
        topList[2] = topList[1];
        topList[1] = listHash[i];
    } else if(objHash[listHash[i]] > objHash[topList[2]]){
        topList[2] = listHash[i];
    }
}

const resp = topList[0]*topList[1]*topList[2];

console.log(objHash, listHash, topList);
console.log(resp);