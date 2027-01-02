import "../../tools/build.mjs"
import {appendFile,mkdir,rm,cp,readFile,writeFile} from 'node:fs/promises'
const output='dist/amplify-preview'
await rm(output,{force:true,recursive:true})
await mkdir(output,{recursive:true})
for(const file of ['css','js','index.html'])await cp('apps/studio/'+file,output+'/'+file,{recursive:true})
await cp("dist/studio/physics", output + "/physics", { recursive: true })
await cp("NOTICE.md", output + "/NOTICE.md")
const entry=output+'/js/app.js'
const content=await readFile(entry,'utf8')
const clean=content.replace(/^PG\.debug=.*$/m,'')
if(content===clean||clean.includes('PG.debug='))throw Error('Review debug hook before staging')
await writeFile(entry,clean)
console.log('Offline static UI preview staged. No deployment, diagnostics, auth or server API.')
await appendFile(output+'/css/styles.css','\n'+await readFile('apps/bridge/layout.css','utf8'))
// The build wipes this folder every run; restore the committed Amplify app identity so a
// rebuild never silently drops which Gen 3 app the next deploy targets.
await cp('infrastructure/aws/amplify.jsonc',output+'/amplify.jsonc')
