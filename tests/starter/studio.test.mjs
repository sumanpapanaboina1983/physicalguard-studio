import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fresh,record,eligible} from '../fixture.mjs'
const base={where:'floor',site:'Warehouse A',asset:'standard',cfgApproved:true}
for(const [name,delta,expected] of [
 ['standard',{},'allow'],['restricted',{asset:'controlled'},'deny'],['missing site',{site:''},'hold'],['missing asset',{asset:''},'hold'],['foreign site',{site:'Warehouse B'},'hold'],['no approval',{cfgApproved:false},'deny']
])test('PG-04.2 '+name,()=>assert.equal(fresh().decide({...base,...delta}).r,expected))
test('PG-02.1 seed identities',()=>{const p=fresh();assert.equal(Object.keys(p.MACHINES).length,2);assert.equal(p.S.evidence.length,5);assert.equal(p.PRESETS.length,4)})
test('PG-03.2 discovery and applicability',()=>{
 const p=fresh();p.S.forked=true
 assert.equal(p.release().status,'held')
 assert.equal(p.ev(record(p,'M-002','observe','v1')).result,'inconclusive')
 assert.equal(p.ev(record(p,'M-002','observe')).result,'fail')
 assert(p.discovered());assert(!p.rt2())
 assert.equal(p.applies(p.ev('EV-101'),'v2').k,'hold')
 assert.equal(p.applies(p.ev('EV-104'),'v2').k,'ok')
})
test('PG-10.1 partial and cancelled do not qualify',()=>{
 const p=fresh();p.S.forked=true;p.S.bound=true;record(p,'M-002')
 const id=record(p,'M-001','enforce','v2',true)
 assert.equal(p.ev(id).result,'inconclusive');assert.equal(p.release().status,'held')
})
test('PG-11.1 eligibility remains distinct',()=>{
 const p=eligible();assert.equal(p.release().status,'eligible');assert(!p.S.approved)
 p.S.bound=false;assert.equal(p.release().status,'held')
})
test('PG-25 reset and independent fixture state',()=>{
 const a=eligible(),b=fresh();assert(!b.S.forked);a.reset()
 assert.equal(a.S.runs.length,0);assert.equal(a.S.evidence.length,5);assert.equal(a.release().status,'none')
})
test('PG-24 repeatable sample',()=>{
 const p=fresh(),args={cfg:'v2',mission:'M-002',control:'observe',seed:42}
 const sample=t=>JSON.stringify(p.sample(p.trace(args),t))
 const a=sample(20);sample(40);assert.equal(sample(20),a)
})
test('RT-04 to RT-07 simulated response and follow-up',()=>{
 const p=fresh();p.S.ops.scenario='fault';p.startMission()
 function until(stage){for(let i=0;i<6000;i++){if(p.S.incident?.stage===stage)return;p.tickOps(.02)}assert.fail(stage)}
 until('detected');assert.equal(p.S.ops.cmd.kind,'pause');p.approveCmd();until('paused')
 assert.equal(p.S.ops.cmd.kind,'recover');p.approveCmd();until('closed')
 assert.equal(p.cfgStatus('v1').t,'Approved, under review')
 record(p,'M-001','enforce','v1');assert.equal(p.cfgStatus('v1').t,'Approved')
})
test('RT-04 reject cannot become a sent command',()=>{
 const p=fresh();p.S.ops.scenario='fault';p.startMission()
 for(let i=0;i<6000&&!p.S.incident;i++)p.tickOps(.02)
 p.rejectCmd();assert.equal(p.S.ops.cmd.state,'rejected');assert.equal(p.S.ops.sched.length,0)
})
