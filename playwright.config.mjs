import {defineConfig} from 'playwright/test'
const plan=process.env.PG_PLAN_ONLY==='1'
const baseURL='http://127.0.0.1:4183'
export default defineConfig({
 testDir:'tests',testMatch:['**/browser/*.spec.mjs','**/journeys/*.spec.mjs','**/visual/*.spec.mjs','**/accessibility/*.spec.mjs'],
 testIgnore:'**/legacy.spec.mjs',reporter:[['list'],['html',{open:'never'}]],workers:1, retries:0,timeout:210000,expect:{timeout:15000},
 use:{baseURL,viewport:{width:1280,height:800},contextOptions:{reducedMotion:'reduce'},trace:'retain-on-failure',screenshot:'only-on-failure',browserName:'chromium',launchOptions:{
 executablePath:process.env.PG_CHROMIUM_PATH,args:plan?['--disable-3d-apis','--disable-gpu']:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 }},
 webServer:{command:'npm run dev:memory',url:baseURL+'/api/v1/health',reuseExistingServer:false,env:{PORT:'4183'},timeout:90000},
 projects:[{name:'chromium'}]
})
