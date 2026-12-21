import {defineConfig} from "@playwright/test";
export default defineConfig({
  testDir:"./tests",
  timeout:45_000,
  workers:2,
  reporter:"list",
  use:{
    baseURL:"http://127.0.0.1:3100",
    browserName:"chromium",
    launchOptions:{executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",args:["--no-sandbox"]},
    reducedMotion:"reduce",
  },
  webServer:{command:"npm run start -- --hostname 127.0.0.1 --port 3100",url:"http://127.0.0.1:3100",reuseExistingServer:!process.env.CI,timeout:120_000},
});
