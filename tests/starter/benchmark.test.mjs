import {test} from 'node:test'
import assert from 'node:assert/strict'
import {compare} from '../../packages/experiments/compare.mjs'
function setup(){
 const head={snapshot:'demo-1',gate:'held',complete:true}
 return {catalog:['a','b','c'],affected:['a','b'],full:{...head,results:{a:'fail',b:'pass',c:'pass'}},targeted:{...head,results:{a:'fail',b:'pass'}}}
}
test('comparable labeled example',()=>assert.equal(compare(setup()).reduction,1/3))
for(const [label,alter] of [
 ['missing affected pass',x=>delete x.targeted.results.b],
 ['omitted failure',x=>{x.affected=['b'];delete x.targeted.results.a}],
 ['missing reference case',x=>delete x.full.results.c],
 ['different decision',x=>x.targeted.gate='eligible'],
 ['incomplete',x=>x.targeted.complete=false],
 ['changed version',x=>x.targeted.snapshot='demo-2'],
 ['different outcome',x=>x.targeted.results.b='fail'],
 ['unresolved',x=>x.full.results.c='inconclusive'],
 ['no denominator',x=>x.catalog=[]]
])test('no savings claim for '+label,()=>{const x=setup();alter(x);const y=compare(x);assert.equal(y.ok,false);assert.equal(y.reduction,null)})
