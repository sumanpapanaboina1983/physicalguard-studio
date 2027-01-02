import {test,expect} from 'playwright/test'
test('registry filters physical machines across a candidate fork',async({page})=>{
 await page.goto('/')
 await page.getByText('Open Studio',{exact:true}).first().click()
 await page.fill('#rq','atlas')
 await expect(page.locator('.rg tbody tr')).toHaveCount(1)
 await page.getByText('R-104 Atlas',{exact:true}).first().click()
 await page.click('#fork')
 await page.click('[data-act=allm]')
 await page.fill('#rq','')
 await expect(page.locator('.rg tbody tr')).toHaveCount(2)
 expect(await page.evaluate(()=>window.PG.changedParts())).toEqual(['ctl'])
})
test('stopped playback respects the cutoff and adds no evidence',async({page})=>{
 await page.goto('/')
 await page.click('#explore')
 await page.evaluate(()=>{window.PG.debug.A.preset('route');window.PG.debug.touch()})
 await page.click('#labRun')
 await page.waitForFunction(()=>!window.PG.S.lab.pending)
 await page.evaluate(()=>{window.PG.S.lab.t=12})
 await page.click('[data-act=lab-stop]')
 await expect.poll(()=>page.evaluate(()=>window.PG.S.runs.length)).toBe(1)
 const count=await page.evaluate(()=>{
 const p=window.PG
 const n=p.S.evidence.length
 p.debug.A.replay(p.S.runs[0].id)
 p.S.lab.t=999
 p.debug.touch()
 return n
 })
 await expect(page.locator('.lt')).toContainText('Stopped early')
 await expect.poll(()=>page.evaluate(()=>window.PG.S.lab.t<=window.PG.S.runs[0].terminal.cut)).toBeTruthy()
 expect(await page.evaluate(()=>window.PG.S.evidence.length)).toBe(count)
})
test('presenter moves through eight chapters without duplicating approvals',async({page})=>{
 test.setTimeout(240000)
 await page.goto('/')
 await page.click('#launch')
 await page.click('[data-act=present]')
 const next=page.locator('#presNext'),act=page.locator('#presGo')
 const complete=()=>page.evaluate(()=>window.PG.steps().every(s=>s.ok))
 const state=()=>page.evaluate(()=>{const p=window.PG;return [p.S.pz.i,p.steps().filter(s=>s.ok).length,document.querySelector('#presGo')?.textContent,document.querySelector('#dlg').open].join('|')})
 for(let n=0;n<26&&!await complete();n++){
 const prev=await state()
 if(await act.isVisible())await act.click()
 else await next.click()
 await expect.poll(state,{timeout:20000}).not.toEqual(prev)
 if(await page.locator('#ack').isVisible()){
 await page.check('#ack')
 await page.click('#approveOk')
 await expect(page.locator('#dlg')).toBeHidden()
 }
 }
 expect(await complete()).toBe(true)
 const counts=()=>page.evaluate(()=>{const s=window.PG.S;return [s.runs.length,s.evidence.length,s.decisions.length,s.passports.length]})
 const before=await counts()
 await page.getByRole('button',{name:'Previous chapter'}).click()
 await next.click()
 expect(await counts()).toEqual(before)
 await page.keyboard.press('Escape')
 await expect(next).toHaveCount(0)
})
