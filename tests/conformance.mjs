import assert from 'node:assert/strict'
import {test} from 'node:test'
import {pathToFileURL} from 'node:url'
import {available,find,casesFor} from '../tools/kit.mjs'
export function register(id){
 const f=find(id),rows=casesFor(f)
 if(!available(f)){
  test(id+' pending implementation',{timeout:5000},()=>{
   assert.fail('BLOCKED '+id+' needs '+f.driver+' calling the actual implementation. No acceptance claim.')
  })
  return
 }
 for(const c of rows)test(c.id+' • AC-'+f.f+'-04',{timeout:20000},async()=>{
  const {run}=await import(pathToFileURL(f.driver).href)
  assert.equal(typeof run,'function')
  const actual=await run(Object.freeze(structuredClone(c.input)))
  assert.deepStrictEqual(actual,c.expected)
 })
}
