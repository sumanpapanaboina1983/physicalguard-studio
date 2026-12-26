import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {json} from './kit.mjs'
for(const [folder,base] of [['studio','studio'],['studio-legacy','legacy']]){
 const orig=json('tools/'+base+'-baseline.json'),root='apps/'+folder+'/'
 const names=fs.readdirSync(root,{recursive:true}).map(n=>n.replaceAll('\\','/')).filter(n=>n!=='package.json'&&fs.statSync(root+n).isFile())
 let changed=0
 for(const name of new Set([...names,...Object.keys(orig)])){
 const hash=names.includes(name)?createHash('sha256').update(fs.readFileSync(root+name)).digest('hex'):null
 if(hash!==orig[name]){console.log('Review',name);changed++}
 }
 console.log(folder,'Original files:',Object.keys(orig).length,'Differences:',changed)
 if(changed)process.exitCode=1
}
