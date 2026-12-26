import ts from 'typescript'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {isBuiltin} from 'node:module'
const entries=new Map()
for(const layer of ['apps','adapters','packages'])for(const dir of fs.readdirSync(layer)){
 const base=path.resolve(layer,dir)
 if(!fs.existsSync(base+'/package.json'))continue
 const {name,dependencies={}}=JSON.parse(fs.readFileSync(base+'/package.json'))
 assert(!entries.has(name))
 entries.set(name,{base,layer,dependencies})
}
const walk=(name,active=[])=>{
 assert(!active.includes(name),'Circular workspace link '+[...active,name].join(' → '))
 const {base,layer,dependencies}=entries.get(name)
 const internal=Object.keys(dependencies).filter(n=>n.startsWith('@physicalguard/'))
 for(const id of internal){
 const target=entries.get(id)
 assert(target && target.layer!=='apps' && (layer!=='packages'||target.layer==='packages'),name+' cannot depend on '+id)
 walk(id,[...active,name])
 }
 if(active.length)return
 for(const file of fs.readdirSync(base,{recursive:true}).filter(f=>f.endsWith('.ts')&&!f.includes('node_modules'))){
 const full=path.resolve(base,file)
 const tree=ts.createSourceFile(file,fs.readFileSync(full,'utf8'),ts.ScriptTarget.Latest)
 function visit(n){
 const ref=ts.isImportDeclaration(n)||ts.isExportDeclaration(n)?n.moduleSpecifier:ts.isCallExpression(n)&&n.expression.kind===ts.SyntaxKind.ImportKeyword?n.arguments[0]:undefined
 if(ref&&ts.isStringLiteral(ref)){
 const spec=ref.text
 if(spec.startsWith('.'))assert(path.resolve(path.dirname(full),spec).startsWith(base+path.sep),'Cross-package relative import in '+full)
 else if(isBuiltin(spec))assert(layer!=='packages','Runtime dependency in domain '+full)
 else {
 const id=spec.split('/').slice(0,spec.startsWith('@')?2:1).join('/')
 assert(id in dependencies,'Undeclared '+id+' in '+full)
 assert(layer!=='packages'||internal.includes(id),'Infrastructure dependency in '+full)
 }
 }
 ts.forEachChild(n,visit)
 }
 visit(tree)
 }
}
for(const id of entries.keys())walk(id)
console.log(entries.size+' workspaces checked for dependency direction, declarations and cycles')
