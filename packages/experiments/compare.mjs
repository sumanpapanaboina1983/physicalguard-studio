// Pure comparison over supplied reports. Independent execution and labeling are external responsibilities.
export function compare({full,targeted,affected,catalog}){
 const issues=[]
 const valid=ids=>Array.isArray(ids)&&ids.every(x=>typeof x==='string'&&x.length)&&new Set(ids).size===ids.length
 if(!valid(catalog)||!valid(affected)||!catalog.length||!full?.results||!targeted?.results)
  return {ok:false,issues:['incomplete_inputs'],reduction:null}
 const f=Object.keys(full.results),s=Object.keys(targeted.results)
 if(!full.snapshot||full.snapshot!==targeted.snapshot) issues.push('snapshot_mismatch')
 if(!['eligible','held'].includes(full.gate)||full.gate!==targeted.gate)issues.push('gate_mismatch')
 if(full.complete!==true||targeted.complete!==true||!s.length||f.length!==catalog.length||catalog.some(x=>!f.includes(x)))issues.push('incomplete_reference_or_selection')
 if(!affected.every(x=>catalog.includes(x))||s.some(x=>!f.includes(x)))issues.push('unknown_case')
 if([...Object.values(full.results),...Object.values(targeted.results)].some(v=>!['pass','fail'].includes(v)))issues.push('unresolved_outcome')
 const missed=affected.filter(x=>!s.includes(x))
 const missedFailures=f.filter(x=>full.results[x]==='fail'&&!s.includes(x))
 const different=s.filter(x=>full.results[x]!==targeted.results[x])
 if(missed.length||missedFailures.length||different.length)issues.push('coverage_or_result_mismatch')
 return {ok:issues.length===0,issues,full:f.length,selected:s.length,missed,missedFailures,different,
  reduction:issues.length||!f.length?null:(f.length-s.length)/f.length}
}
