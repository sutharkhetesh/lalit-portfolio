import {spawn} from "node:child_process";
import {mkdir,readFile,writeFile} from "node:fs/promises";

const port=3101;
const url=`http://127.0.0.1:${port}`;
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port",String(port)],{stdio:"inherit"});
const run=(args)=>new Promise((resolve,reject)=>{
  const process=spawn("node",args,{stdio:"inherit",env:{...globalThis.process.env,CHROME_PATH:globalThis.process.env.CHROME_PATH||"/usr/bin/google-chrome"}});
  process.on("error",reject);
  process.on("exit",code=>code===0?resolve():reject(new Error(`Audit exited with status ${code}`)));
});
try{
  let ready=false;
  for(let i=0;i<60;i++){
    try{const response=await fetch(url);if(response.ok){ready=true;break;}}catch{}
    await new Promise(resolve=>setTimeout(resolve,500));
  }
  if(!ready)throw new Error("Production server did not become ready.");
  await mkdir("docs/audit",{recursive:true});
  const summary=[];
  for(const device of ["desktop","mobile"]){
    const file=`docs/audit/${device}.json`;
    await run(["node_modules/lighthouse/cli/index.js",url,`--output-path=${file}`,"--output=json","--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage","--quiet",...(device==="desktop"?["--preset=desktop"]:[])]);
    const report=JSON.parse(await readFile(file,"utf8"));
    summary.push({device,scores:Object.fromEntries(Object.entries(report.categories).map(([id,category])=>[id,Math.round(category.score*100)])),lcpMs:report.audits["largest-contentful-paint"].numericValue,cls:report.audits["cumulative-layout-shift"].numericValue,tbtMs:report.audits["total-blocking-time"].numericValue,speedIndex:report.audits["speed-index"].numericValue});
  }
  await writeFile("docs/audit/summary.json",JSON.stringify(summary,null,2));
  console.log(summary);
}finally{server.kill();}
