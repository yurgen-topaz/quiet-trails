import test from 'node:test';
import assert from 'node:assert/strict';
import {SPOTS,nearbySpot} from '../src/systems/home-interactions.js';
test('each furniture interaction is reachable',()=>{for(const spot of SPOTS){assert.equal(nearbySpot(spot.x)?.id,spot.id);assert.equal(nearbySpot(spot.x-64)?.id,spot.id);assert.equal(nearbySpot(spot.x+64)?.id,spot.id);}});
test('interaction zones do not overlap or block exit',()=>{for(let i=0;i<SPOTS.length;i++)for(let j=i+1;j<SPOTS.length;j++)assert.ok(Math.abs(SPOTS[i].x-SPOTS[j].x)>=130);assert.equal(nearbySpot(1130),undefined);assert.equal(nearbySpot(0),undefined);});
