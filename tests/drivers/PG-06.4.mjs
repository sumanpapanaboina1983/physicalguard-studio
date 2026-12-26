import {applies} from '@physicalguard/assurance'
export const run=({fingerprint,requiredEqual,nowMs,validUntilMs})=>applies(fingerprint,requiredEqual,nowMs,validUntilMs)
