import test from 'node:test';
import assert from 'node:assert/strict';
import {rainIntensity} from '../src/visuals/weather.js';
test('rain starts and ends gradually',()=>{assert.equal(rainIntensity(0),0);assert.equal(rainIntensity(51000),.5);assert.equal(rainIntensity(60000),1);assert.equal(rainIntensity(99000),.5);assert.equal(rainIntensity(105000),0);});
test('weather repeats',()=>assert.equal(rainIntensity(60000),rainIntensity(240000)));
