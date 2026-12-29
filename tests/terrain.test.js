import test from 'node:test';
import assert from 'node:assert/strict';
import {supported} from '../src/scenes/forest-layout.js';
test('decoration bases must fit entirely on one ground segment',()=>{assert.equal(supported(700,20,40),false);assert.equal(supported(750,0,0),false);assert.equal(supported(850,20,40),true);assert.equal(supported(1470,20,40),false);assert.equal(supported(1590,20,40),false);});

test('new forest gaps and safe ground',()=>{assert.equal(supported(3045,0,0),false);assert.equal(supported(3100,20,20),false);assert.equal(supported(3200,20,40),true);assert.equal(supported(3860,0,0),false);});
