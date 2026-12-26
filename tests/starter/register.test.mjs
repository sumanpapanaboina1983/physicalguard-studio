import test from 'node:test'
import assert from 'node:assert/strict'
import {preflight} from '../../infrastructure/register.mjs'
const rows=()=>Array.from({length:11},(_,i)=>({id:'HC'+String(i+1).padStart(2,'0'),condition:'Test condition',owner:'fixture',checkedAt:'2026-12-25T12:00:00Z',revision:'example',artifact:'sample/'+i,status:'verified'}))
test('D00-F01 missing usage and duplicate installation detected at once',()=>{
 const a=rows();a[2]=a[1]
 assert.deepEqual(preflight(a),['HC02 expected once','HC03 expected once'])
})
test('PG-18.3 receipt cannot be required before submission',()=>{
 const a=rows();a[10].status='pending'
 assert.deepEqual(preflight(a),[])
 assert.deepEqual(preflight(a,{receipt:true}),['HC11 pending review'])
})
test('PG-18.3 distinct evidence and timestamps',()=>{
 const a=rows();a[2].artifact=a[1].artifact;a[4].checkedAt=''
 assert.equal(preflight(a).length,2)
})
test('D00-F01 incomplete fields and unknown control block',()=>{
 const a=rows();a.push(null);a[0].owner=' ';a[0].revision=null;a[8].status='pending'
 assert.equal(preflight(a).length,4)
})
