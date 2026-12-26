import {anomaly} from '@physicalguard/runtime'
export const run=({offsetCm,active,fresh})=>anomaly(fresh?offsetCm/100:null,active)
