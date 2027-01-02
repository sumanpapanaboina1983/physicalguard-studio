import {test,expect} from 'playwright/test'
test('@journey change → evaluate → approve → challenge → save → reload → clear',async({page})=>{
 const failures=[]
 page.on('pageerror',e=>failures.push(e.message))
 await page.goto('/')
 await page.click('#launch')
 const seen=new Set()
 const step=page.locator('#guideGo')
 for(let n=0;n<22;n++){
 const key=await step.getAttribute('data-act')
 console.log('Guide action',key)
 if(key==='g-fault')break
 seen.add(key)
 const prev=await step.innerText()
 await step.click()
 await expect.poll(async()=>await page.locator('#ack').isVisible()||await step.getAttribute('data-act')!==key||await step.innerText()!==prev,{timeout:20000}).toBeTruthy()
 if(await page.locator('#ack').isVisible()){
 await page.check('#ack')
 await page.click('#approveOk')
 await expect(page.locator('#dlg')).toBeHidden()
 }
 }
 await expect(page.getByText('Journey complete.',{exact:true}).first()).toBeVisible()
 await expect(page.locator('#main')).toContainText('Suspended')
 expect(await page.evaluate(()=>window.PG.release('v2').status)).toBe('suspended')
 await page.click('[data-act=ctx][data-arg=control]')
 await page.click('[data-act=ctx][data-arg=site]')
 await expect(page.locator('#main')).toContainText('Not covered')
 expect(await page.evaluate(()=>window.PG.standing(window.PG.passport('v2')).t)).toBe('Approved')
 for(const key of ['g-fork','g-observe','g-impact','g-bind','g-required','g-bench','g-approve','g-challenge'])expect(seen.has(key),key).toBeTruthy()
 const workspace=async()=>{await page.click('#resetBtn');await page.click('#diagnostics summary')}
 await workspace()
 const out=page.locator('#checkResult')
 for(const status of [201,200]){
 const saved=page.waitForResponse(r=>r.url().endsWith('/runs')&&r.status()===status)
 await page.click('[data-check=save]')
 expect((await (await saved).json()).receipt.releaseCredit).toBe(false)
 await expect(out).toContainText('no release credit')
 }
 await page.reload()
 if(await page.locator('#explore').isVisible())await page.click('#explore')
 await workspace()
 await page.click('[data-check=list]')
 await expect(out).toContainText('1 saved')
 await page.click('[data-check=clear]')
 await expect(out).toHaveText('No saved checks.')
 await page.click('#wsReset')
 await page.click('#resetOk')
 await expect(page.locator('#dlg')).toBeHidden()
 expect(failures).toEqual([])
})
