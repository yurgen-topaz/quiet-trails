import test from 'node:test';
import assert from 'node:assert/strict';
import {daylight,DAY_LENGTH} from '../src/systems/daylight.js';
test('daylight wraps seamlessly',()=>{assert.deepEqual(daylight(0),daylight(DAY_LENGTH));assert.deepEqual(daylight(-1000),daylight(DAY_LENGTH-1000));});
test('daylight palette and opacity stay bounded',()=>{for(let t=0;t<DAY_LENGTH;t+=1000){const d=daylight(t);assert.ok(d.darkness>=0&&d.darkness<=.4);assert.ok(Number.isInteger(d.color)&&d.color>=0&&d.color<=0xffffff);}});
test('night is darker than dusk and day',()=>{assert.ok(daylight(DAY_LENGTH*.55).darkness>daylight(DAY_LENGTH*.32).darkness);assert.equal(daylight(0).darkness,0);});
