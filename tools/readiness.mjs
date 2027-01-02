import {readFileSync} from 'node:fs'
import {preflight,localEvidence,OFFICIAL_CATEGORIES} from '../infrastructure/register.mjs'
import {hackathonSubmissionGate} from '../packages/core/decision-probes.mjs'
const receipt=process.argv.includes('--receipt')
const rows=JSON.parse(readFileSync('specifications/hackathon/register.json','utf8'))
const effective=localEvidence(rows,path=>readFileSync(path,'utf8'))
for(const row of effective)if(row.reason)console.error(row.id+' '+row.reason)
const issues=preflight(effective,{receipt})
console.log(receipt?'Receipt-inclusive check':'Pre-entry check. HC11 proof follows actual submission.')
for(const issue of issues)console.error(issue)
console.log('Structural blockers: '+issues.length+'. Verify links, eligibility, rights, current rules, release and proof manually.')

// A bracketed section with no following "(url)" is an unfilled prompt from the
// draft template, not real content - removed, never counted as substantive.
// A bracketed link's own text is substantive; only the URL in parentheses is dropped.
function substantiveWordCount(markdown){
 const stripped=markdown.replace(/\[([^\]]*)\]\(([^)]*)\)/g,'$1').replace(/\[[^\]]*\]/g,'')
 return stripped.trim().split(/\s+/).filter(Boolean).length
}
const article=readFileSync('specifications/hackathon/submission-article.md','utf8')
const manifest=JSON.parse(readFileSync('specifications/hackathon/submission-manifest.json','utf8'))
const submission=hackathonSubmissionGate({
 tags:manifest.category&&OFFICIAL_CATEGORIES.includes(manifest.category)?1:0,
 words:substantiveWordCount(article),
 seconds:typeof manifest.videoSeconds==='number'?manifest.videoSeconds:Infinity,
 disclosure:manifest.verbalDisclosure===true,
 rights:manifest.rightsConfirmed===true,
})
console.log('Submission readiness: '+(submission.ready?'ready':'not ready ('+submission.reason+')')+'. A clean checklist never submits the form by itself.')

if(issues.length||!submission.ready)process.exitCode=1
