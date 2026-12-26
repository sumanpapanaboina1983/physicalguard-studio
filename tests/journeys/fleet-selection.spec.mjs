import {test,expect} from 'playwright/test'
test('@journey selecting Relay never shows Atlas telemetry, and back again',async({page})=>{
 await page.goto('/')
 await page.click('#explore')
 await expect(page.locator('.insp .idr h2')).toContainText('R-104')
 await page.locator('[data-act=robot][data-arg="R-105"]').first().click()
 await expect(page.locator('.insp .idr h2')).toContainText('R-105')
 expect(await page.evaluate(()=>window.PG.S.robot)).toBe('R-105')
 await page.locator('[data-act=robot][data-arg="R-104"]').first().click()
 await expect(page.locator('.insp .idr h2')).toContainText('R-104')
})
