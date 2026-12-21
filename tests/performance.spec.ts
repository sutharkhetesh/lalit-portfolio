import {test,expect} from "@playwright/test";
import {writeFileSync,mkdirSync} from "node:fs";

test("local production load measurements",async({browser})=>{
  const report=[];
  for(const [name,width,height] of [["desktop",1440,900],["mobile",390,844]] as const){
    const context=await browser.newContext({baseURL:"http://127.0.0.1:3100",viewport:{width,height},deviceScaleFactor:name==="mobile"?2:1,isMobile:name==="mobile",hasTouch:name==="mobile",reducedMotion:"no-preference"});
    const page=await context.newPage();
    await page.addInitScript(()=>{
      let lcp=0,cls=0,interaction=0;
      const metrics=()=>({lcp,cls,interaction});
      Object.defineProperty(window,"portfolioMetrics",{value:metrics});
      new PerformanceObserver(list=>{for(const entry of list.getEntries())lcp=entry.startTime;}).observe({type:"largest-contentful-paint",buffered:true});
      new PerformanceObserver(list=>{for(const entry of list.getEntries()){const event=entry as PerformanceEventTiming;if(event.interactionId)interaction=Math.max(interaction,event.duration);}}).observe({type:"event",buffered:true,durationThreshold:16} as PerformanceObserverInit);
      new PerformanceObserver(list=>{for(const entry of list.getEntries()){const shift=entry as PerformanceEntry&{hadRecentInput:boolean;value:number};if(!shift.hadRecentInput)cls+=shift.value;}}).observe({type:"layout-shift",buffered:true});
    });
    await page.goto("/",{waitUntil:"networkidle"});
    await page.waitForTimeout(1600);
    const metrics=await page.evaluate(()=>{
      const navigation=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      const resources=performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const observations=(window as unknown as {portfolioMetrics:()=>{lcp:number;cls:number;interaction:number}}).portfolioMetrics();
      return {...observations,domContentLoaded:navigation.domContentLoadedEventEnd,load:navigation.loadEventEnd,transferBytes:navigation.transferSize+resources.reduce((sum,r)=>sum+r.transferSize,0),scriptBytes:resources.filter(r=>r.initiatorType==="script").reduce((sum,r)=>sum+r.transferSize,0),resources:resources.length};
    });
    if(name==="mobile"){await page.getByRole("button",{name:"Open menu"}).click();await page.getByRole("button",{name:"Close menu"}).click();}else{await page.getByRole("link",{name:"Scroll to discover"}).click();}
    await page.waitForTimeout(300);
    const interaction=await page.evaluate(()=>(window as unknown as {portfolioMetrics:()=>{interaction:number}}).portfolioMetrics().interaction);
    report.push({name,...metrics,interaction});
    expect(metrics.lcp).toBeGreaterThan(0);
    await context.close();
  }
  mkdirSync("docs",{recursive:true});
  writeFileSync("docs/performance.json",JSON.stringify(report,null,2));
  console.log(report);
});
