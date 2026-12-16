import assert from 'node:assert/strict';
import {evaluateCheck} from '../public/tools/business-check.mjs';
const fill=x=>Array(10).fill(x);
const cases=[
 ['all established',()=>{const r=evaluateCheck(fill('2'));assert.equal(r.points,20);assert.equal(r.known,10);assert.equal(r.service,'03');assert(r.areas.every(a=>a.priority===3))}],
 ['all no',()=>{const r=evaluateCheck(fill('0'));assert.equal(r.points,0);assert.equal(r.service,'01');assert(r.areas.every(a=>a.priority===0))}],
 ['all partial',()=>{const r=evaluateCheck(fill('1'));assert.equal(r.points,10);assert(r.areas.every(a=>a.priority===2))}],
 ['all unknown',()=>{const r=evaluateCheck(fill('u'));assert.equal(r.known,0);assert.equal(r.max,0);assert(r.areas.every(a=>a.status==='Por confirmar'))}],
 ['fiscal priority',()=>{const a=fill('2');a[2]='0';assert.equal(evaluateCheck(a).service,'02')}],
 ['tech priority',()=>{const a=fill('2');a[8]='0';assert.equal(evaluateCheck(a).service,'04')}],
 ['unknown not zero',()=>{const a=fill('2');a[4]='u';const r=evaluateCheck(a);assert.equal(r.known,9);assert.equal(r.points,18);assert.equal(r.max,18);assert.equal(r.areas[2].status,'Por confirmar')}],
 ['no plus unknown',()=>{const a=fill('2');a[0]='0';a[1]='u';assert.equal(evaluateCheck(a).areas[0].status,'Revisar y confirmar')}],
 ['known issue outranks unknown',()=>{const a=fill('2');a[0]='u';a[8]='0';assert.equal(evaluateCheck(a).service,'04')}],
 ['missing',()=>assert.throws(()=>evaluateCheck(fill('2').slice(1)))],
 ['invalid',()=>{const a=fill('2');a[0]='9';assert.throws(()=>evaluateCheck(a))}],
 ['sparse',()=>assert.throws(()=>evaluateCheck(Array(10)))]
];for(const [name,fn] of cases){fn();console.log('PASS '+name)}console.log('BUSINESS_CHECK_TESTS='+cases.length+'/'+cases.length);
