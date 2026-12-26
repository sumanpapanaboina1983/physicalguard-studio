import {all,find,casesFor,available} from './kit.mjs'
const id=process.argv[2],list=id?[find(id)]:all
let count=0,drivers=0
for(const f of list){
 const rows=casesFor(f)
 count+=rows.length
 if(available(f))drivers++
 if(id)console.table(rows.map(r=>({case:r.id,input:JSON.stringify(r.input),expect:JSON.stringify(r.expected)})))
}
console.log(list.length+' features, '+count+' examples, '+drivers+' local drivers. Fixture integrity only. No implementation verdict.')
