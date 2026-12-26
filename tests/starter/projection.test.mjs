import {test} from 'node:test'
import assert from 'node:assert/strict'
import {segmentOffset,driftProbe,releaseSubset,validitySubset} from '../../packages/core/decision-probes.mjs'
test('RT-02 translation and segment reversal preserve distance',()=>{
 for(const n of [-4,0,12]){
  const p={x:n+2,y:n+3},a={x:n,y:n},b={x:n,y:n+6}
  assert.equal(segmentOffset(p,a,b),2)
  assert.equal(segmentOffset(p,b,a),2)
 }
 assert.equal(segmentOffset({x:NaN,y:0},{x:0,y:0},{x:5,y:0}),null)
})
test('RT-03 only one first deviation during a continuous episode',()=>{
 let open=false,count=0
 for(const cm of [149,150,151,160,null,179]){
  const out=driftProbe({offsetCm:cm,active:open,fresh:cm!==null})
  count+=out.newFindings
  if(out.state==='open')open=true
 }
 assert.equal(count,1)
})
test('PG-10.1 every subset missing a requirement holds',()=>{
 for(let mask=0;mask<16;mask++){
  const input=Object.fromEntries(['rt2','control','rt1','reused'].map((x,i)=>[x,Boolean(mask&(1<<i))]))
  const actual=releaseSubset(input)
  assert.equal(actual.gate,mask===15?'eligible':'held')
  assert(!('approved' in actual))
 }
})
test('PG-11.3 restoring a control never resurrects a revoked probe',()=>{
 for(const control of [true,false])assert.equal(validitySubset({nowMs:25,expiresMs:200,revoked:true,control}).usable,false)
})
