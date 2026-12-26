import {readFileSync} from 'node:fs'
import {preflight} from '../infrastructure/register.mjs'
const receipt=process.argv.includes('--receipt')
const rows=JSON.parse(readFileSync('specifications/hackathon/register.json','utf8'))
const issues=preflight(rows,{receipt})
console.log(receipt?'Receipt-inclusive check':'Pre-entry check. HC11 proof follows actual submission.')
for(const issue of issues)console.error(issue)
console.log('Structural blockers: '+issues.length+'. Verify links, eligibility, rights, current rules, release and proof manually.')
if(issues.length)process.exitCode=1
