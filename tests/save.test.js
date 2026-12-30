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

import {plant,water,harvest} from '../src/systems/gardening.js';
import {carried,transfer} from '../src/systems/storage.js';
import {cook,eat} from '../src/systems/cooking.js';
test('full garden and kitchen lifecycle across reloads',()=>{save({items:[0,1],finds:['m1','m2']});let d=load();assert.ok(plant(d,0));assert.ok(plant(d,1));assert.ok(water(d,0));save(d);d=load();assert.equal(d.watered[0],true);assert.equal(carried(d).seed,0);for(let i=0;i<2;i++)assert.ok(harvest(d,i,d.growth[i]+30000));save(d);d=load();assert.equal(carried(d).seed,2);assert.equal(carried(d).crop,2);assert.ok(cook(d,'pie'));assert.ok(transfer(d,'pie','in'));save(d);d=load();assert.equal(carried(d).crop,0);assert.equal(eat(d,'pie'),false);assert.ok(transfer(d,'pie','out'));assert.ok(eat(d,'pie'));save(d);d=load();assert.equal(carried(d).pie,0);assert.equal(d.items.length,2);assert.equal(d.finds.length,2);assert.equal(carried(d).seed,2);});
test('legacy planted beds migrate without resetting growth',()=>{save({items:[0,1],garden:[true,false,false,false]});const a=load();assert.ok(a.growth[0]>0);assert.equal(load().growth[0],a.growth[0]);});
