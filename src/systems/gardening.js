import {carried} from './storage.js';
export const BED_COUNT=4;
export function cleanGarden(value,limit){const beds=Array.from({length:BED_COUNT},(_,i)=>value?.[i]===true);let left=limit;return beds.map(b=>b&&left>0?(left--,true):false);}
export function plant(d,index){if(!Number.isInteger(index)||index<0||index>=BED_COUNT||d.garden?.[index]||carried(d).seed<1)return false;d.garden=cleanGarden(d.garden,d.items.length);d.garden[index]=true;return true;}
