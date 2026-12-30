import test from 'node:test';
import assert from 'node:assert/strict';
import {LOCATIONS,ROUTES,routeBetween,nearbyExit} from '../src/systems/world-map.js';
test('all routes connect known locations and have return routes',()=>{for(const r of ROUTES){assert.ok(LOCATIONS[r.from]);assert.ok(LOCATIONS[r.to]);assert.ok(routeBetween(r.to,r.from));assert.ok(r.exit>=0&&r.exit<LOCATIONS[r.from].width);assert.ok(r.spawn>=0&&r.spawn<LOCATIONS[r.to].width);}});
test('exit detection is local',()=>{assert.equal(nearbyExit('forest',4750).to,'grove');assert.equal(nearbyExit('forest',2400),undefined);});
