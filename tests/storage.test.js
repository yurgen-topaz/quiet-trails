import test from 'node:test';
import assert from 'node:assert/strict';
import {carried,transfer,cleanStorage} from '../src/systems/storage.js';
test('storage preserves discovery history and quantities',()=>{const d={items:[0,1],finds:['m1','m2'],storage:{}};assert.ok(transfer(d,'seed','in',true));assert.equal(carried(d).seed,0);assert.equal(d.items.length,2);assert.ok(transfer(d,'seed','out'));assert.equal(carried(d).seed,1);assert.ok(transfer(d,'mushroom','in'));assert.equal(carried(d).mushroom,1);assert.equal(d.finds.length,2);assert.equal(cleanStorage({seed:99},d).seed,2);});
