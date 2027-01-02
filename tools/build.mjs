import {build} from 'esbuild'
import {appendFile,cp,mkdir,readFile,writeFile,rm} from 'node:fs/promises'
const out='dist/studio'
await rm(out,{recursive:true,force:true})
await mkdir(out+'/physics',{recursive:true})
for(const dir of ['css','js'])await cp('apps/studio/'+dir,out+'/'+dir,{recursive:true})
const html=await readFile('apps/studio/index.html','utf8')
if(!html.includes('</body>'))throw Error('Review new Studio entry')
await writeFile(out+'/index.html',html.replace('</body>','<script src="bridge.js"></script></body>'))
for(const f of ['mujoco.js','mujoco.wasm'])await cp('node_modules/@mujoco/mujoco/'+f,out+'/physics/'+f)
await cp('NOTICE.md',out+'/NOTICE.md')
const base={bundle:true,platform:'browser',target:'es2022'}
await build({...base,entryPoints:['apps/bridge/main.ts'],outfile:out+'/bridge.js'})
await build({...base,entryPoints:['apps/bridge/execution.mjs'],define:{window:'globalThis'},outfile:out+'/physics/worker.js',format:'esm',
 plugins:[{name:'wasm-loader',setup(build){build.onResolve({filter:/^@mujoco\/mujoco$/},()=>({path:'./mujoco.js',external:true}))}}]})
console.log('Built local Studio with opt-in diagnostics at '+out)
await appendFile(out+'/css/styles.css','\n'+await readFile('apps/bridge/layout.css','utf8'))
