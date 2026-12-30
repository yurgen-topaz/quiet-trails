import test from 'node:test';
import assert from 'node:assert/strict';
import {FINDS,REGIONAL_FINDS,SECRET_FINDS,cleanFinds,counts} from '../src/systems/collection.js';
test('regional finds have unique persistent IDs',()=>{const ids=[...FINDS,...Object.values(REGIONAL_FINDS).flat(),...Object.values(SECRET_FINDS)].map(f=>f[0]);assert.equal(new Set(ids).size,ids.length);assert.deepEqual(cleanFinds(ids),ids);});
test('regional finds count with legacy finds',()=>{const c=counts({finds:cleanFinds(['g1','g1','v2','m1'])});assert.equal(c.glowcap,1);assert.equal(c.amethyst,1);assert.equal(c.mushroom,1);});

test('secret discoveries persist and count',()=>{assert.equal(counts({finds:cleanFinds(['secret-grove','secret-cave','secret-grove'])}).secret,2);});
