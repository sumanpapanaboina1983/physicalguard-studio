// Structural preflight only. No network access, acceptance decisions or submission.
export function preflight(rows,{receipt=false}={}){
 const issues=[]
 if(!Array.isArray(rows))return ['register must be an array']
 const keys=Array.from({length:11},(_,i)=>'HC'+String(i+1).padStart(2,'0'))
 const text=v=>typeof v==='string'&&v.trim().length>0
 for(const row of rows)if(!keys.includes(row?.id))issues.push('unknown row')
 for(const id of keys){
  const matches=rows.filter(row=>row?.id===id)
  if(matches.length!==1){issues.push(id+' expected once');continue}
  const row=matches[0]
  if(!text(row.condition))issues.push(id+' condition missing')
  if(id==='HC11'&&!receipt)continue
  if(row.status!=='verified'){issues.push(id+' pending review');continue}
  for(const k of ['owner','artifact','revision'])if(!text(row[k]))issues.push(id+' '+k+' missing')
  if(!text(row.checkedAt)||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(row.checkedAt)||!Number.isFinite(Date.parse(row.checkedAt)))issues.push(id+' timestamp missing or invalid')
 }
 const proof=id=>rows.find(r=>r?.id===id)?.artifact?.toString().trim()
 if(proof('HC02')&&proof('HC02')===proof('HC03'))issues.push('HC03 needs distinct usage evidence or anchor')
 // A skill-usage event and an actual-deployment event can be the same real action, but each
 // row's condition is checked against its own distinct material, never a shared reference:
 // a reviewer opening HC04 alone must land on deployment facts, not HC03's usage framing.
 if(proof('HC03')&&proof('HC03')===proof('HC04'))issues.push('HC04 needs distinct deployment evidence or anchor')
 return issues
}
// Single category declared for the whole submission (HC09). Matches the official rules tag list.
export const OFFICIAL_CATEGORIES=['#commercial-potential']
export function validateCategory(tag){
 return typeof tag==='string'&&OFFICIAL_CATEGORIES.includes(tag)
}
// A verified row whose recorded rule revision no longer matches the current reviewed revision
// cannot still attest to the live form. Revert it to pending and keep the prior reading archived.
export function reconcile(rows,ruleVersion){
 const archive=[]
 const next=rows.map(row=>{
  if(row?.status!=='verified'||row.revision===ruleVersion)return row
  archive.push({id:row.id,revision:row.revision,checkedAt:row.checkedAt,status:row.status})
  return {...row,status:'pending',revision:ruleVersion}
 })
 return {rows:next,archive}
}

// A recorded verification is historical. A local release review also needs the actual proof.
// Return a separate projection so the input register and prior dates remain intact.
export function localEvidence(rows,read){
 return rows.map(row=>{
  if(row.status!=='verified')return row
  const [path,anchor]=String(row.artifact||'').split('#')
  let reason='evidence file missing'
  try{
   const body=read(path)
   if(anchor&&body.includes(`<a id="${anchor}">`))return row
   reason='evidence anchor missing'
  }catch(error){
   if(error.code!=='ENOENT')throw error
  }
  return {...row,status:'pending',reason}
 })
}
