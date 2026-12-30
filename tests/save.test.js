import test from 'node:test';
import assert from 'node:assert/strict';
import {load,save} from '../src/systems/save.js';
let value=null;
globalThis.localStorage={getItem:()=>value,setItem:(_,v)=>{value=v;}};
test('empty save',()=>{value=null;assert.deepEqual(load(),{items:[],checkpoint:false,finds:[],homeCheckpoint:false,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}});});
test('round trip',()=>{assert.equal(save({items:[1,3],checkpoint:true}),true);assert.deepEqual(load(),{items:[1,3],checkpoint:true,finds:[],homeCheckpoint:false,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}});});
test('invalid data',()=>{value='{"items":[1,1,9,-1,"2"],"checkpoint":"yes"}';assert.deepEqual(load(),{items:[1],checkpoint:false,finds:[],homeCheckpoint:false,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}});value='{';assert.deepEqual(load(),{items:[],checkpoint:false,finds:[],homeCheckpoint:false,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}});});

test('new finds migrate and deduplicate',()=>{value=JSON.stringify({items:[2],checkpoint:true,finds:['m1','m1','bad','c1']});assert.deepEqual(load(),{items:[2],checkpoint:true,finds:['m1','c1'],homeCheckpoint:false,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}});});

test('home checkpoint survives reload',()=>{save({items:[2],checkpoint:true,finds:['m1'],homeCheckpoint:true,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}});assert.deepEqual(load(),{items:[2],checkpoint:true,finds:['m1'],homeCheckpoint:true,locationCheckpoint:null,storage:{},garden:[false,false,false,false],growth:[0,0,0,0],watered:[false,false,false,false],harvest:0,food:{},spent:{}});});

test('new location checkpoint survives reload',()=>{save({locationCheckpoint:'cave'});assert.equal(load().locationCheckpoint,'cave');});
