import test from 'node:test';
import assert from 'node:assert/strict';
import {cook} from '../src/systems/cooking.js';
import {carried} from '../src/systems/storage.js';
test('cook only from carried ingredients, preserve finds',()=>{const d={items:[],finds:['m1','m2'],harvest:2,storage:{mushroom:1}};assert.equal(cook(d,'soup'),false);assert.ok(cook(d,'pie'));assert.equal(carried(d).crop,0);assert.equal(carried(d).pie,1);assert.equal(cook(d,'pie'),false);assert.equal(d.finds.length,2);});
