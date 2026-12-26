import {standing} from '@physicalguard/authorization'
export const run=({nowMs,expiresMs,revoked,control})=>standing(nowMs,expiresMs,revoked,control)
