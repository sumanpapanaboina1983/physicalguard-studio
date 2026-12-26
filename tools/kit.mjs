import fs from 'node:fs'
import assert from 'node:assert/strict'
export const read=p=>fs.readFileSync(p,'utf8')
export const json=p=>JSON.parse(read(p))
export const all=json('specifications/features.json').sort((a,b)=>a.order-b.order)
export function find(id){
 const f=all.find(x=>x.id===id)
 if(!f)throw Error('Expected an exact feature ID from specifications/implementation-index.md. Received '+String(id))
 return f
}
export const dir=f=>'specifications/'+f.packet+'/'
export const available=f=>fs.existsSync(f.driver)
export function checkCase(value,def){
 if(def.type==='object'){
  assert(value && typeof value==='object' && !Array.isArray(value))
  assert.deepEqual(Object.keys(value).sort(),[...def.required].sort())
  for(const [key,p] of Object.entries(def.properties))checkCase(value[key],p)
 }else if(def.type==='integer')assert(Number.isSafeInteger(value))
 else {assert(['string','boolean'].includes(def.type));assert.equal(typeof value,def.type)}
}
export function casesFor(f){
 const p=dir(f)
 const rows=json(p+'fixtures/cases.json')
 const answer=json(p+'fixtures/expected-results.json')
 const def=json(p+'contracts/probe.schema.json')
 const review=json(p+'fixtures/review-template.json')
 assert.equal(rows.length,f.conformanceCases)
 assert.equal(Object.keys(answer).length,rows.length)
 assert.equal(new Set(rows.map(x=>JSON.stringify(x.input))).size,rows.length)
 assert.equal(review.checks.length,6)
 const plan=read(p+'acceptance-criteria.md')
 for(const [n,row] of rows.entries()){
  checkCase(row,def)
  assert.equal(row.id,f.id+'-C'+String(n+1).padStart(2,'0'))
  assert.deepEqual(row.expected,answer[row.id])
  assert(plan.includes(row.id))
 }
 for(const {criterion,test} of review.checks)assert(plan.includes(criterion)&&plan.includes(test))
 for(const key of ['input','result']){
  const d=json(p+'contracts/'+key+'.schema.json')
  assert(d.type==='object' && d.additionalProperties===false && d.required.length>0)
 }
 assert(fs.existsSync(f.test))
 assert(read(p+'claude-code-prompt.md').includes('test:feature -- '+f.id))
 return rows
}
