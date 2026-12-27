import {test,expect} from 'playwright/test'
test('@journey a fresh visitor completes the main journey while a separate visitor still sees the untouched baseline',async({browser})=>{
 const contextA=await browser.newContext()
 const contextB=await browser.newContext()
 const pageA=await contextA.newPage()
 const pageB=await contextB.newPage()

 // B opens first and stays at welcome, untouched, for the whole test.
 await pageB.goto('/')
 await expect(pageB.locator('.wel h1')).toContainText('Govern every capability')

 // A completes real steps of the main journey: enters the Studio, creates a
 // v2 candidate from the Policies > Controls screen, then starts a mission.
 await pageA.goto('/')
 await pageA.click('#explore')
 await pageA.click('[data-act="go"][data-arg="policies"]')
 await pageA.click('[data-act="ptab"][data-arg="ctl"]')
 await pageA.click('[data-act="fork"]')
 await expect.poll(()=>pageA.evaluate(()=>window.PG.S.forked)).toBe(true)
 await pageA.click('[data-act="go"][data-arg="mission"]')
 await pageA.click('[data-act="start"][data-arg="normal"]')
 await expect.poll(()=>pageA.evaluate(()=>window.PG.S.ops.status)).not.toBe('idle')

 // The second, independent browser context was never driven through any of
 // this and shows no trace of it: no shared global state leaked across
 // isolated sessions.
 await expect(pageB.locator('.wel h1')).toContainText('Govern every capability')
 await expect(pageB.locator('#explore')).toBeVisible()
 const bHasEntered=await pageB.evaluate(()=>window.PG.S.entered)
 const bForked=await pageB.evaluate(()=>window.PG.S.forked)
 const bOpsStatus=await pageB.evaluate(()=>window.PG.S.ops.status)
 expect(bHasEntered).toBe(false)
 expect(bForked).toBe(false)
 expect(bOpsStatus).toBe('idle')

 // A's own state is unaffected by B ever having loaded the same app.
 const aForked=await pageA.evaluate(()=>window.PG.S.forked)
 expect(aForked).toBe(true)

 await contextA.close()
 await contextB.close()
})
