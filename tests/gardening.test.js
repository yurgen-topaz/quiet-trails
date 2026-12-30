import test from 'node:test';
import assert from 'node:assert/strict';
import {plant} from '../src/systems/gardening.js';
import {carried} from '../src/systems/storage.js';
test('planting spends only carried seeds and preserves discoveries',()=>{const d={items:[0,1],finds:[],storage:{seed:1},garden:[false,false,false,false]};assert.ok(plant(d,0));assert.equal(carried(d).seed,0);assert.equal(d.items.length,2);assert.equal(plant(d,1),false);assert.equal(plant(d,0),false);assert.equal(d.storage.seed,1);});
