import test from 'node:test';
import assert from 'node:assert/strict';
import {load,save} from '../src/systems/save.js';
let value=null;
globalThis.localStorage={getItem:()=>value,setItem:(_,v)=>{value=v;}};
test('empty save',()=>{value=null;assert.deepEqual(load(),{items:[],checkpoint:false});});
test('round trip',()=>{assert.equal(save({items:[1,3],checkpoint:true}),true);assert.deepEqual(load(),{items:[1,3],checkpoint:true});});
test('invalid data',()=>{value='{"items":[1,1,9,-1,"2"],"checkpoint":"yes"}';assert.deepEqual(load(),{items:[1],checkpoint:false});value='{';assert.deepEqual(load(),{items:[],checkpoint:false});});
