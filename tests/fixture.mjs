import fs from 'node:fs'
import vm from 'node:vm'
export function fresh(){
 const ctx=vm.createContext({window:{}})
 for(const n of ['fixtures','engine','ui','views']) vm.runInContext(fs.readFileSync('apps/studio-legacy/js/'+n+'.js','utf8'),ctx,{filename:n+'.js',timeout:3000})
 return ctx.window.PG
}
export const record=(p,mission,control='enforce',cfg='v2',stop=false)=>p.recordRun({cfg,mission,control},stop)
export function eligible(){
 const p=fresh()
 p.S.forked=true
 record(p,'M-002','observe','v1')
 record(p,'M-002','observe')
 p.S.bound=true
 record(p,'M-002')
 record(p,'M-001')
 return p
}
