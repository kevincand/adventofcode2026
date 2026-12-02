// Multiplica os três números que "menos" se repetem na lista;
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

const botList = listHash.slice(0,3);
if(botList[0] > botList[1])
   [botList[0], botList[1]] = [botList[1], botList[0]]
if(botList[0] > botList[2])
   [botList[0], botList[2]] = [botList[2], botList[0]]
if(botList[1] > botList[2])
   [botList[1], botList[2]] = [botList[2], botList[1]]

console.log(listHash, botList);
for(let i=3; i < listHash.length; i++){
    if(objHash[listHash[i]] < objHash[botList[0]]){
        botList[2] = botList[1];
        botList[1] = botList[0];
        botList[0] = listHash[i];
    } else if(objHash[listHash[i]] < objHash[botList[1]]){
        botList[2] = botList[1];
        botList[1] = listHash[i];
    } else if(objHash[listHash[i]] < objHash[botList[2]]){
        botList[2] = listHash[i];
    }
}

const resp = botList[0]*botList[1]*botList[2];

console.log(objHash, listHash, botList);
console.log(resp);