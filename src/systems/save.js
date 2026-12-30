import {cleanFinds} from './collection.js';
const KEY='quiet-trails-save-v1';
export function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');return {items:Array.isArray(d?.items)?[...new Set(d.items.filter(x=>Number.isInteger(x)&&x>=0&&x<8))]:[],checkpoint:d?.checkpoint===true,finds:cleanFinds(d?.finds),homeCheckpoint:d?.homeCheckpoint===true,locationCheckpoint:['grove','cave'].includes(d?.locationCheckpoint)?d.locationCheckpoint:null};}catch{return {items:[],checkpoint:false,finds:[],homeCheckpoint:false,locationCheckpoint:null};}}
export function save(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
