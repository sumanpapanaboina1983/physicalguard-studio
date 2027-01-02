// Bundle the same observer, routing and catalog code into the existing isolated worker.
// Studio keeps ownership of its review state. No capability to dispatch outside the model.
import './worker.ts'
import {createAtlas} from './atlas.ts'
import '../studio/js/fixtures.js'
import '../studio/js/engine.js'
import '../studio/js/runs.js'
import '../studio/js/catalog.js'

const pg=globalThis.PG
let engine
self.addEventListener('message', async ({data})=>{
  if(!data?.job)return
  try{
    engine??=createAtlas()
    pg.sim=await engine
    pg.load(data.state)
    const execute=scope=>{
      const r=pg.produce(scope)
      const run={...r,id:'scenario',terminal:{state:'complete',cut:r.T}}
      r.check=pg.sim.assess(pg.toContract(run))
      return r
    }
    if(data.job==='lab'){
      self.postMessage({records:data.scopes.map(execute)})
    }else if(data.job==='benchmark'){
      self.postMessage({benchmark:pg.runBenchmark()})
    }else if(data.job==='suite'){
      const results={}
      for(const id of data.ids){
        const c=pg.CATALOG.find(x=>x.id===id)
        results[id]=pg.runScenario(c,data.target)
        if(c.rt && data.target==='ctrl' && pg.S.forked){
          const scope=pg.scopeOf({cfg:'v2',mission:c.m,control:'enforce',env:'ENV-01',seed:42},{omit:pg.S.vopt.omit?['latch']:[]})
          results[id].record=execute(scope)
        }
      }
      self.postMessage({results})
    }
  }catch(error){
    console.error(error)
    self.postMessage({error:'Simulation could not complete. No result was accepted.'})
  }
})
