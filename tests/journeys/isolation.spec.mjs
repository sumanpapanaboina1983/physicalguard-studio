import {test,expect} from 'playwright/test'
test('@journey Atlas incident stays isolated when switching to Relay',async({page})=>{
 await page.goto('/')
 await page.click('#explore')
 await page.click('#st3')
 await page.evaluate(()=>{for(let i=0;i<1020;i++)window.PG.tickOps(1/30);window.PG.debug.touch()})
 const inspector=page.locator('.insp')
 await expect(inspector).toContainText('Route deviation')
 await page.locator('[data-act=robot][data-arg="R-105"]').first().click()
 await expect(inspector).toContainText('Relay')
 await expect(inspector).not.toContainText('Route deviation')
})
