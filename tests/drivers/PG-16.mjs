import {compare} from '../../packages/experiments/compare.mjs'
export function run({fullCount,selectedCount,missed,sameGate}){
 const catalog=Array.from({length:fullCount},(_,i)=>'test-'+i)
 const report=(ids,gate)=>({complete:true,snapshot:'probe',gate,results:Object.fromEntries(ids.map(id=>[id,'pass']))})
 const selected=catalog.slice(0,selectedCount),affected=catalog.slice(0,selectedCount+missed)
 const x=compare({catalog,affected,full:report(catalog,'held'),targeted:report(selected,sameGate?'held':'eligible')})
 return {valid:x.ok,reductionPct:x.ok?100*x.reduction:-1}
}
