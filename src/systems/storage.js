import {counts,TYPES} from './collection.js';
export function totals(d){return {seed:Math.max(0,d.items.length-(d.garden||[]).filter(Boolean).length),...counts(d),crop:d.harvest||0};}
export function cleanStorage(value,d){const t=totals(d);return Object.fromEntries(Object.keys(t).filter(k=>Number.isInteger(value?.[k])&&value[k]>0).map(k=>[k,Math.min(t[k],value[k])]).filter(([,n])=>n>0));}
export function carried(d){return Object.fromEntries(Object.entries(totals(d)).map(([k,n])=>[k,n-(d.storage?.[k]||0)]));}
export function transfer(d,type,direction,all=false){const t=totals(d);if(!Object.hasOwn(t,type)||!['in','out'].includes(direction))return false;const storage=cleanStorage(d.storage,d),n=storage[type]||0,available=direction==='in'?t[type]-n:n;if(!available)return false;storage[type]=n+(direction==='in'?1:-1)*(all?available:1);if(!storage[type])delete storage[type];d.storage=storage;return true;}
