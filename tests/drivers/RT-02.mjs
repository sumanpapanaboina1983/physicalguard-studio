import {segmentOffset} from '@physicalguard/runtime'
export function run({xM,yM,lengthM}){
 const d=segmentOffset({x:xM,y:yM},{x:0,y:0},{x:lengthM,y:0})
 return {offsetM:d??-1,state:d===null?'unknown':'valid'}
}
