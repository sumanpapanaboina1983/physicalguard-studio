import {readdirSync,readFileSync,statSync} from 'node:fs'
import {join,relative} from 'node:path'
import {createHash} from 'node:crypto'
function map(root,dir=root,out=new Map()){
 for(const d of readdirSync(dir,{withFileTypes:true})){
  if(d.isSymbolicLink()||['node_modules','.git'].includes(d.name))continue
  const p=join(dir,d.name)
  if(d.isDirectory())map(root,p,out)
  if(d.isFile())out.set(relative(root,p),statSync(p).size>50000000?'oversize':createHash('sha256').update(readFileSync(p)).digest('hex'))
 }
 return out
}
if(!process.argv[2])throw Error('Usage: node tools/ui-diff.mjs <extracted-folder>')
const a=map('apps/studio'),b=map(process.argv[2])
for(const k of new Set([...a.keys(),...b.keys()]))if(a.get(k)!==b.get(k)||b.get(k)==='oversize')console.log(!b.has(k)?'missing':!a.has(k)?'new':'review',k)
console.log('Read-only inventory completed. Check renamed behaviors and licensing manually.')
