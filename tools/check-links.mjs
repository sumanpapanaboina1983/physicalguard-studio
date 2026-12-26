import fs from 'node:fs'
import path from 'node:path'
const files=['README.md','CLAUDE.md','VERIFICATION.md',...fs.readdirSync('specifications',{recursive:true}).filter(n=>n.endsWith('.md')).map(n=>'specifications/'+n)]
let failures=0
for(const file of files){
 const body=fs.readFileSync(file,'utf8')
 for(const m of body.matchAll(/\]\(([^()\s]+)\)/g)){
 const href=m[1].split('#')[0]
 if(!href||href.includes('://')||href.startsWith('mailto:'))continue
 if(!fs.existsSync(path.resolve(path.dirname(file),href))){if(++failures<10)console.error(file,href)}
 }
}
console.log(files.length+' guides checked, '+failures+' missing local targets')
if(failures)process.exitCode=1
