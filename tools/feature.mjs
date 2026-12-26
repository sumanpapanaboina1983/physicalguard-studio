import {read,find,dir,available} from './kit.mjs'
const f=find(process.argv[2]),p=dir(f)
console.log(p+'README.md')
console.log('Dependencies:',f.deps.join(', ')||'none','| Driver:',available(f)?'local projection':'pending')
console.log(read(p+'claude-code-prompt.md'))
for(const file of ['implementation-plan.md','acceptance-criteria.md'])console.log(read(p+file))
if(f.id==='PG-20')console.log('Additional ten PG-20 scenarios in '+p+'simulation-lifecycle.md')
