import {all,available,find} from './kit.mjs'
const selected=process.argv[2]?[find(process.argv[2])]:all
console.table(selected.map(f=>({step:f.order,id:f.id,priority:f.priority,requires:f.deps.join(', '),probes:f.conformanceCases,driver:available(f)?'present':'pending'})))
console.log('Inventory only. A driver or feature document does not establish readiness.')
