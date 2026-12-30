import test from 'node:test';
import assert from 'node:assert/strict';
import {cook,eat} from '../src/systems/cooking.js';
import {carried} from '../src/systems/storage.js';
test('cook only from carried ingredients, preserve finds',()=>{const d={items:[],finds:['m1','m2'],harvest:2,storage:{mushroom:1}};assert.equal(cook(d,'soup'),false);assert.ok(cook(d,'pie'));assert.equal(carried(d).crop,0);assert.equal(carried(d).pie,1);assert.equal(cook(d,'pie'),false);assert.equal(d.finds.length,2);});

test('eat only carried meals',()=>{const d={items:[],finds:[],food:{pie:2},storage:{pie:1}};assert.ok(eat(d,'pie'));assert.equal(carried(d).pie,0);assert.equal(eat(d,'pie'),false);assert.equal(d.storage.pie,1);});

test('unknown recipes are rejected safely',()=>{const d={items:[],finds:[]};for(const id of ['unknown','toString','__proto__']){assert.equal(cook(d,id),false);assert.equal(eat(d,id),false);}});
