import test from 'node:test';import assert from 'node:assert/strict';import {validEntry,summarize} from './model.js';
const entry=(created,extra={})=>({id:'1',title:'Read',category:'Learning',duration:30,mood:8,notes:'',tags:[],created,...extra});
test('validates data and rejects invalid mood and length',()=>{assert.ok(validEntry(entry('2026-12-06T12:00:00')));assert.ok(!validEntry(entry('2026-12-06T12:00:00',{mood:11})));assert.ok(!validEntry(entry('bad')));assert.ok(!validEntry(entry('2026-12-06T12:00:00',{title:' '})));});
test('calculates streak and daily summary',()=>{assert.deepEqual(summarize([entry('2026-12-06T12:00:00'),entry('2026-12-05T12:00:00')],new Date('2026-12-06T13:00:00')),{streak:2,count:1,minutes:30,mood:8});});
test('empty history',()=>assert.deepEqual(summarize([]),{streak:0,count:0,minutes:0,mood:null}));
