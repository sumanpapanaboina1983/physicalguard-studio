import assert from 'node:assert/strict'
import {all,find,dir,json} from './kit.mjs'
// Implements only the exact vocabulary generated for this kit. Reject schema growth until reviewed.
const keywords=new Set(['$ref','$defs','$schema','title','type','properties','required','additionalProperties','items','format','minimum','minLength'])
function walk(d,v,root){
 for(const key of Object.keys(d))if(!keywords.has(key))throw Error('Unsupported keyword '+key)
 if(d.$ref){
  assert(d.$ref.startsWith('#/$defs/'))
  return walk(root.$defs[d.$ref.split('/').at(-1)],v,root)
 }
 switch(d.type){
 case 'object':
  assert(v!==null && typeof v==='object' && !Array.isArray(v))
  assert.equal(d.additionalProperties,false)
  assert.deepEqual(Object.keys(d.properties).sort(),[...d.required].sort())
  assert.deepEqual(Object.keys(v).sort(),[...d.required].sort())
  for(const k of d.required)walk(d.properties[k],v[k],root)
  return
 case 'array':
  assert(Array.isArray(v)); for(const a of v)walk(d.items,a,root); return
 case 'integer':
  assert(Number.isSafeInteger(v)); if(d.minimum!=null)assert(v>=d.minimum); return
 case 'number':assert(Number.isFinite(v));return
 case 'boolean':assert.equal(typeof v,'boolean');return
 case 'string':
  assert.equal(typeof v,'string')
  assert(v.length>=(d.minLength??0))
  if(d.format){assert.equal(d.format,'date-time');assert(v.endsWith('Z')&&Number.isFinite(Date.parse(v)))}
  return
 default: throw Error('Unsupported schema type '+d.type)
 }
}
const list=process.argv[2]?[find(process.argv[2])]:all
let good=0,bad=0
for(const f of list)for(const key of ['input','result']){
 const root=json(dir(f)+'contracts/'+key+'.schema.json')
 const sample=json(dir(f)+'fixtures/'+key+'-shape.json')
 walk(root,sample,root);good++
 const reject=x=>{assert.throws(()=>walk(root,x,root),{name:'AssertionError'});bad++}
 reject({...sample,unexpectedField:true})
 for(const field of root.required){
  const omitted={...sample};delete omitted[field];reject(omitted)
  reject({...sample,[field]:null})
 }
}
console.log('Operation schema checks:',good,'examples accepted,',bad,'malformed variants rejected. No product code evaluated.')
