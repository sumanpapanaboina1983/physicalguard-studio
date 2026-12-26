import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>fs.readFileSync('specifications/'+p,'utf8')
const all=JSON.parse(read('features.json')), seen=new Set()
assert.equal(all.length,83)
assert.equal(new Set(all.map(r=>r.module)).size,11)
for(const f of all.sort((a,b)=>a.order-b.order)){
 assert(!seen.has(f.id))
 for(const id of f.deps)assert(seen.has(id),f.id+' needs '+id)
 const plan=read(f.path)
 for(const id of ['FR-'+f.f+'-01','BR-'+f.f+'-01','AC-'+f.f+'-01','AC-'+f.f+'-02','TS-'+f.f+'-01','TS-'+f.f+'-02'])assert(plan.includes('### '+id),id)
 assert(plan.includes(f.component))
 seen.add(f.id)
}
for(const file of ['index.html','js/twin.js','js/plan.js','js/views.js','js/app.js','js/three.min.js','js/three.LICENSE.txt']) assert(fs.existsSync('apps/studio/'+file),file)
console.log('83 specification records valid, prerequisites ordered, original frontend seams present. Product acceptance remains separate.')

const vectors=JSON.parse(fs.readFileSync('tests/feature-vectors.json'))
assert.equal(vectors.length,all.length)
for (const f of all){
 const v=vectors.find(x=>x.feature===f.id)
 assert(v && v.target===f.test && v.action && v.check,f.id+' test vector missing')
 assert(read(f.path).includes(v.action)&&read(f.path).includes(v.check),f.id+' vector differs from plan')
}
console.log('83 concrete fixture and observation pairs align with feature plans.')
