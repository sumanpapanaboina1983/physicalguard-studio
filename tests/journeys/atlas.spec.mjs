import {test,expect} from 'playwright/test'
test('Unavailable physics worker yields no simulated evidence',async({page})=>{
  await page.route('**/physics/worker.js',route=>route.abort())
  await page.goto('/')
  await page.click('#launch')
  for(const action of ['g-start','g-fork','g-observe']) await page.locator('#guideGo[data-act="'+action+'"]').click()
  await expect(page.locator('#toast')).toContainText('unavailable')
  expect(await page.evaluate(()=>[window.PG.S.runs.length,window.PG.release().status])).toEqual([0,'held'])
})
