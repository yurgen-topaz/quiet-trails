import {carried} from './storage.js';
export const BED_COUNT=4;
export function cleanGarden(value,limit){const beds=Array.from({length:BED_COUNT},(_,i)=>value?.[i]===true);let left=limit;return beds.map(b=>b&&left>0?(left--,true):false);}
export function plant(d,index){if(!Number.isInteger(index)||index<0||index>=BED_COUNT||d.garden?.[index]||carried(d).seed<1)return false;d.garden=cleanGarden(d.garden,d.items.length);d.garden[index]=true;d.growth=cleanGrowth(d.growth,d.garden);d.watered=cleanWatered(d.watered,d.garden);return true;}

export const GROW_MS=30000;
export function cleanGrowth(value,beds,now=Date.now()){return beds.map((b,i)=>b?(Number.isFinite(value?.[i])&&value[i]>0?Math.min(value[i],now):now):0);}
export function growthStage(start,now=Date.now()){return start?Math.min(4,1+Math.floor(Math.max(0,now-start)/(GROW_MS/3))):0;}

export function cleanWatered(v,beds){return beds.map((b,i)=>b&&v?.[i]===true);}
export function water(d,i,now=Date.now()){if(!d.garden?.[i]||d.watered?.[i]||growthStage(d.growth[i],now)===4)return false;d.watered=cleanWatered(d.watered,d.garden);d.watered[i]=true;d.growth[i]=Math.max(1,d.growth[i]-10000);return true;}
export function harvest(d,i,now=Date.now()){if(!d.garden?.[i]||growthStage(d.growth[i],now)!==4)return false;d.garden[i]=false;d.growth[i]=0;d.watered=cleanWatered(d.watered,d.garden);d.harvest=(d.harvest||0)+1;return true;}
