import {carried} from './storage.js';
export const RECIPES={tea:{name:'Травяной чай',icon:'🍵',ingredients:{herb:1}},soup:{name:'Грибной суп',icon:'🍲',ingredients:{mushroom:2}},pie:{name:'Фруктовый пирог',icon:'🥧',ingredients:{crop:2}}};
export function canCook(d,id){if(!Object.hasOwn(RECIPES,id))return false;const r=RECIPES[id],v=carried(d);return Object.entries(r.ingredients).every(([k,n])=>v[k]>=n);}
export function cook(d,id){if(!canCook(d,id))return false;d.spent??={};d.food??={};for(const [k,n] of Object.entries(RECIPES[id].ingredients))d.spent[k]=(d.spent[k]||0)+n;d.food[id]=(d.food[id]||0)+1;return true;}
export function cleanFood(v){return Object.fromEntries(Object.keys(RECIPES).filter(k=>Number.isSafeInteger(v?.[k])&&v[k]>0).map(k=>[k,v[k]]));}
export function cleanSpent(v,d){const t=carried({...d,spent:{},storage:{}});return Object.fromEntries(['herb','mushroom','crop'].filter(k=>Number.isSafeInteger(v?.[k])&&v[k]>0&&t[k]>0).map(k=>[k,Math.min(v[k],t[k])]));}

export function eat(d,id){if(!Object.hasOwn(RECIPES,id)||!(carried(d)[id]>0))return false;d.food[id]--;if(!d.food[id])delete d.food[id];return true;}
