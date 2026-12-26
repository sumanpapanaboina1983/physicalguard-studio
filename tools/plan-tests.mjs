import {spawnSync} from 'node:child_process'
const child=spawnSync(process.execPath,['node_modules/playwright/cli.js','test',...process.argv.slice(2)],{env:{...process.env,PG_PLAN_ONLY:'1'},stdio:'inherit'})
if(child.error)throw child.error
process.exitCode=child.status??1
