import {test,expect} from 'playwright/test'
test('@journey a seed-only difference between branches is shown as a non-comparable warning, above the fold',async({page})=>{
 await page.goto('/')
 await page.click('#explore')
 await page.click('[data-act=go][data-arg=lab]')
 await page.click('[data-act=preset][data-arg=route]')
 await page.click('summary:has-text("Configure this experiment")')
 await page.click('[data-act=lane-two]')
 await page.selectOption('#l-seed1','43')
 await expect(page.locator('.vb')).toContainText('confounding variable')
 const box=await page.locator('.vb').boundingBox()
 expect(box.y).toBeLessThan(800)
})
