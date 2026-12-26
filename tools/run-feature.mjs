import {spawnSync} from 'node:child_process'
import {available,all,find} from './kit.mjs'
const arg=process.argv[2],list=arg==='--available'?all.filter(available):[find(arg)]
if(!list.length)throw Error('No driver selected')
if(!available(list[0])){
 console.error('BLOCKED. Connect '+list[0].driver+' to implementation. See specifications/'+list[0].packet+'/automated-test-plan.md')
 process.exit(2)
}
console.log('Running decision projections for '+list.map(x=>x.id).join(', ')+'. Consumer and independent tests remain separate.')
const result=spawnSync(process.execPath,['--test','--test-concurrency=3',...list.map(f=>f.test)],{stdio:'inherit'})
if(result.error)throw result.error
process.exitCode=result.status??1
