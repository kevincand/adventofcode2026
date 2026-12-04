// Calcula número mínimo de instruções necessárias para reimprimir cada código de barras da lista;
import fs from 'node:fs';

const data = fs.readFileSync('./input_4_1.txt', 'utf8');

const listCod = data.trim().split(/\r?\n/);

let amountInst = 0;
let instructions;
let control;

listCod.map(cod => {
    instructions = 1;
    control = 0;
    for(let i = 0; i < cod.length; i++){
        if(cod[i] != '?'){
            for(let j = i + instructions; j < cod.length; j += instructions){
                if(cod[j] != '?' && cod[i] != cod[j]){
                    instructions++;
                    control = 1;
                    j = cod.length;
                }
            }
        }
        if(control){
            i = -1;
            control = 0;
        }
    }
    amountInst +=instructions;
});

console.log(amountInst);