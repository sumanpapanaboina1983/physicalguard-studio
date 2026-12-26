import {mujoco} from '@physicalguard/adapter-simulation'
export async function run(input){
 const {trace}=await mujoco.run(input)
 return {frames:trace.length,timeMs:trace.at(-1).timeMs,contact:trace.some(f=>f.contact)}
}
