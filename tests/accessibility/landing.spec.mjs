import {test,expect} from 'playwright/test'
import {AxeBuilder} from '@axe-core/playwright'
test('@a11y keyboard and accessible names on welcome and checks',async({page},info)=>{
 await page.goto('/')
 await page.focus('#explore')
 await page.keyboard.press('Enter')
 await page.focus('#resetBtn')
 await page.keyboard.press('Enter')
 await page.locator('#diagnostics summary').focus()
 await page.keyboard.press('Space')
 await expect(page.getByRole('button',{name:'Check latest run'})).toBeVisible()
 const report=await new AxeBuilder({page}).include('#dlg').analyze()
 await info.attach('axe-dialog',{body:JSON.stringify(report.violations),contentType:'application/json'})
 expect(report.violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
 await page.keyboard.press('Escape')
 await expect(page.locator('#dlg')).toBeHidden()
})
