import {cleanFinds} from './collection.js';
const KEY='quiet-trails-save-v1';
export function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');return {items:Array.isArray(d?.items)?[...new Set(d.items.filter(x=>Number.isInteger(x)&&x>=0&&x<8))]:[],checkpoint:d?.checkpoint===true,finds:cleanFinds(d?.finds)};}catch{return {items:[],checkpoint:false,finds:[]};}}
export function save(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
