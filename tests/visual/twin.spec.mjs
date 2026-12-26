import {test,expect} from 'playwright/test'
test('@visual renderer handoff keeps the same measured cursor',async({page},info)=>{
 test.setTimeout(180000)
 await page.goto('/')
 expect(await page.evaluate(()=>matchMedia('(prefers-reduced-motion:reduce)').matches)).toBe(true)
 await page.click('#launch')
 for (const action of ['g-start','g-fork','g-observe']){
 await page.locator('#guideGo[data-act="'+action+'"]').click()
 }
 await page.locator('#guideGo[data-act=g-observe]').click()
 await expect(page.locator('#guideGo')).toHaveAttribute('data-act','g-impact',{timeout:30000})
 const sample=()=>page.evaluate(()=>{
 const p=window.PG,r=p.laneRecs()[1],t=p.split().t,event=r.events.find(e=>e.text==='Latch opens')
 return {before:p.at(r,t-1).door,after:p.at(r,event.t).door,at:p.S.lab.t,count:p.S.runs.length}
 })
 const a=await sample()
 expect(a.before).toBe(0)
 expect(a.after).toBeGreaterThan(.95)
 const plan=page.locator('.plan2d svg')
 const isPlan=process.env.PG_PLAN_ONLY==='1'
 if(!isPlan){
 await expect(page.locator('canvas.twin')).toHaveCount(1)
 expect(await page.evaluate(()=>window.PG.debug.twin.goal)).toBeNull()
 await page.locator('[data-act=flat]').first().click()
 }
 await expect(plan).toHaveCount(2)
 await info.attach('divergence-plan',{body:await page.screenshot(),contentType:'image/png'})
 if(!isPlan){
 await page.locator('[data-act=flat]').first().click()
 await expect(page.locator('canvas.twin')).toHaveCount(1)
 await info.attach('divergence-twin',{body:await page.screenshot(),contentType:'image/png'})
 }
 expect(await sample()).toEqual(a)
})
