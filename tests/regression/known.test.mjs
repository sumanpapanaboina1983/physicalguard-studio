// Expected RED on the unmodified source. Do not change intended behavior to make these green.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {record,eligible,fresh} from '../fixture.mjs'
test('PG-09.2 missing reuse proof holds',()=>{const p=eligible();p.S.evidence=p.S.evidence.filter(e=>e.id!=='EV-104');assert.equal(p.release().status,'held')})
test('PG-11.3 lost required control invalidates current use',()=>{const p=eligible();p.S.approved={by:'Demo reviewer'};p.S.bound=false;assert.notEqual(p.release().status,'approved')})
test('PG-11.2 rerun never changes approved evidence',()=>{const p=eligible();p.S.approved={by:'Demo reviewer'};const before=p.passportJSON('v2');record(p,'M-001');assert.equal(p.passportJSON('v2'),before)})
test('PG-24 interrupted replay preserves inconclusive outcome',()=>{
 const p=fresh();p.S.forked=true;p.S.bound=true
 record(p,'M-001','enforce','v2',true)
 const r=p.S.runs[0]
 // Reproduce the existing app.js replay transition. Replace this setup with the real public action after migration.
 Object.assign(p.S.lab,{lanes:[{cfg:r.cfg,mission:r.mission,control:r.control}],seed:r.seed,preset:'',status:'replay',replay:r.id,done:[undefined],t:0,playing:true})
 assert.equal(r.result,'inconclusive');assert.doesNotMatch(p.V.lab(),/Passing evidence/)
})
