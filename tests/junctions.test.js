import test from 'node:test';
import assert from 'node:assert/strict';
import {nearbyRoutes,DIRECTIONS} from '../src/systems/world-map.js';
test('junction returns all nearby directions without unrelated routes',()=>{const routes=Object.keys(DIRECTIONS).map(direction=>({from:'forest',exit:200,direction}));routes.push({from:'forest',exit:500,direction:'east'},{from:'home',exit:200,direction:'north'});assert.equal(nearbyRoutes('forest',200,65,routes).length,4);assert.equal(nearbyRoutes('forest',350,65,routes).length,0);});
test('existing routes remain available',()=>assert.equal(nearbyRoutes('forest',55)[0].to,'home'));
