import {cleanGarden} from './gardening.js';
import {cleanStorage} from './storage.js';
import {cleanFinds} from './collection.js';
const KEY='quiet-trails-save-v1';
export function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');const data={items:Array.isArray(d?.items)?[...new Set(d.items.filter(x=>Number.isInteger(x)&&x>=0&&x<8))]:[],checkpoint:d?.checkpoint===true,finds:cleanFinds(d?.finds),homeCheckpoint:d?.homeCheckpoint===true,locationCheckpoint:['grove','cave'].includes(d?.locationCheckpoint)?d.locationCheckpoint:null};data.garden=cleanGarden(d?.garden,data.items.length);data.storage=cleanStorage(d?.storage,data);return data;}catch{return {items:[],checkpoint:false,finds:[],homeCheckpoint:false,locationCheckpoint:null,storage:{},garden:[false,false,false,false]};}}
export function save(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
