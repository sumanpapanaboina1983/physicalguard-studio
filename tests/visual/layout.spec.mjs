import {test,expect} from 'playwright/test'
for(const [width,height] of [[1440,900],[1280,800],[390,844]]){
 test('@visual landing and mission layout '+width,async({page},info)=>{
 await page.setViewportSize({width,height})
 await page.goto('/')
 await page.evaluate(()=>document.fonts.ready)
 if(width>900&&process.env.PG_PLAN_ONLY==='1'){
 const stage=await page.locator('.wel .stage').boundingBox()
 const intro=await page.locator('.wel section').boundingBox()
 expect(stage.x).toBeGreaterThanOrEqual(intro.x+intro.width)
 }
 for(const state of ['welcome','mission']){
 if(state==='mission')await page.click('#explore')
 const target=page.locator(state==='welcome'?'#launch':'#main')
 await expect(target).toBeVisible()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1)
 const box=await target.boundingBox()
 expect(box.width).toBeGreaterThan(60)
 expect(box.x).toBeGreaterThanOrEqual(-1)
 expect(box.x+box.width).toBeLessThanOrEqual(width+1)
 await info.attach(state,{body:await page.screenshot({animations:'disabled'}),contentType:'image/png'})
 if(state==='welcome'&&process.env.PG_PIXEL_GATE==='1')await expect(page).toHaveScreenshot('welcome-'+width+'.png',{maxDiffPixelRatio:0.002,animations:'disabled'})
 }
 })
}
