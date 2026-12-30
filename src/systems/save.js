import {cleanFood,cleanSpent} from './cooking.js';
import {cleanGarden,cleanGrowth,cleanWatered} from './gardening.js';
import {cleanStorage} from './storage.js';
import {cleanFinds} from './collection.js';
const KEY='quiet-trails-save-v1';
export function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');const data={items:Array.isArray(d?.items)?[...new Set(d.items.filter(x=>Number.isInteger(x)&&x>=0&&x<8))]:[],checkpoint:d?.checkpoint===true,finds:cleanFinds(d?.finds),homeCheckpoint:d?.homeCheckpoint===true,locationCheckpoint:['grove','cave'].includes(d?.locationCheckpoint)?d.locationCheckpoint:null};data.garden=cleanGarden(d?.garden,data.items.length);data.growth=cleanGrowth(d?.growth,data.garden);data.watered=cleanWatered(d?.watered,data.garden);data.harvest=Number.isSafeInteger(d?.harvest)&&d.harvest>=0?d.harvest:0;data.food=cleanFood(d?.food);data.spent=cleanSpent(d?.spent,data);data.storage=cleanStorage(d?.storage,data);if(data.garden.some((b,i)=>b&&!d?.growth?.[i]))save(data);return data;}catch{return {items:[],checkpoint:false,finds:[],homeCheckpoint:false,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}};}}
export function save(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
