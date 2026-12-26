import {test,expect} from 'playwright/test'
test('new Studio opens and runs a separate WASM worker',async({page})=>{
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto('/')
 await page.click('#explore')
 await expect(page.locator('#main')).toBeVisible()
 await page.click('#resetBtn')
 await page.click('#diagnostics summary')
 await page.click('[data-check=save]')
 await expect(page.locator('#checkResult')).toContainText('Finish a Lab run')
 await page.click('[data-check=physics]')
 await expect(page.locator('#checkResult')).toContainText(/MuJoCo .*101 samples · contact detected/,{timeout:35000})
 expect(errors).toEqual([])
})
