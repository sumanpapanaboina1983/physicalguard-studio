import {defineConfig} from 'playwright/test'
export default defineConfig({
 testMatch:"legacy.spec.mjs",testDir:'tests/browser',timeout:45000,workers:1,retries:0,
 use:{launchOptions:{executablePath:process.env.PG_CHROMIUM_PATH},baseURL:'http://127.0.0.1:4174',contextOptions:{reducedMotion:'reduce'},trace:'retain-on-failure',screenshot:'only-on-failure'},
 webServer:{command:'node tools/legacy.mjs',url:'http://127.0.0.1:4174',reuseExistingServer:false,env:{PORT:'4174'}},
 projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName}}))
})
