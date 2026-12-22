import {test,expect,chromium} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {projects} from "../src/data/projects";

test("all portfolio pages and original images load",async({page})=>{
  const errors:string[]=[];
  const failures:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  page.on("response",response=>{if(response.status()>=400&&!response.url().includes("/missing-page"))failures.push(response.url());});
  for(const path of ["/","/projects","/about","/contact",...projects.map(p=>"/projects/"+p.slug)]){
    const response=await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    if(path==="/" || path==="/about"){
      await expect(page.getByRole("img",{name:/Professional portrait of Lalit Suthar/})).toHaveAttribute("src",/lalit-professional.webp/);
    }
    await page.evaluate(async()=>{for(const img of document.images){img.loading="eager";await img.decode().catch(()=>{});}});
    expect(await page.locator("img").evaluateAll(imgs=>imgs.every(img=>img instanceof HTMLImageElement&&img.complete&&img.naturalWidth>0))).toBe(true);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]);
  expect(failures).toEqual([]);
  const missing=await page.goto("/missing-page");
  expect(missing?.status()).toBe(404);
  await expect(page.getByText("PAGE NOT FOUND")).toBeVisible();
});

test("gallery filter, image viewer and keyboard navigation",async({page})=>{
  await page.goto("/projects");
  await page.getByRole("button",{name:"Bedroom",exact:true}).click();
  await expect(page.locator(".project-card")).toHaveCount(2);
  await page.getByRole("button",{name:"All",exact:true}).click();
  await expect(page.locator(".project-card")).toHaveCount(7);
  await page.getByRole("link",{name:/The Ivory Residence/}).first().click();
  const image=page.getByRole("button",{name:/Enlarge image/}).first();
  await image.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog").getByText(/2 of 6/)).toBeVisible();
  await page.getByRole("button",{name:"Previous image"}).click();
  await expect(page.getByRole("dialog").getByText(/1 of 6/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(image).toBeFocused();
  await page.getByRole("link",{name:/NEXT COLLECTION/}).click();
  await expect(page).toHaveURL(/quiet-contemporary/);
});

test("phone, WhatsApp, résumé and contact validation",async({page,request})=>{
  await page.goto("/contact");
  await expect(page.locator('a[href="tel:+917849950141"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://wa.me/917849950141"]').first()).toBeVisible();
  const downloadPromise=page.waitForEvent("download");
  await page.getByRole("link",{name:"Download CV",exact:true}).click();
  expect((await downloadPromise).suggestedFilename()).toBe("lalit-suthar-resume.pdf");
  const pdf=await request.get("/documents/lalit-suthar-resume.pdf");
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  await page.getByRole("button",{name:"Prepare email inquiry"}).click();
  await expect(page.getByText("Enter a name between 2 and 100 characters.")).toBeVisible();
  await page.getByLabel("Your name").fill("Test User");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Project type").selectOption("Residential interior");
  await page.getByLabel("Your message").fill("I would like to discuss a living room design.");
  await page.getByRole("button",{name:"Prepare email inquiry"}).click();
  await expect(page.getByRole("link",{name:"Open email draft"})).toHaveAttribute("href",/^mailto:sutharlalit7873@gmail.com/);
  const invalid=await request.post("/api/contact",{data:{name:"x"}});
  expect(invalid.status()).toBe(400);
});

test("responsive widths, mobile navigation, reduced motion and static study",async({page})=>{
  await page.goto("/about");
  const desktopNav=page.getByRole("navigation",{name:"Main navigation"});
  await expect(desktopNav.getByRole("link",{name:"About"})).toHaveAttribute("aria-current","page");
  await expect(desktopNav.getByRole("link",{name:"Home"})).not.toHaveAttribute("aria-current","page");
  await desktopNav.getByRole("link",{name:"Home"}).click();
  await expect(desktopNav.getByRole("link",{name:"Home"})).toHaveAttribute("aria-current","page");
  for(const width of [320,375,390,430,768,1024,1280,1440,1920,2560]){
    await page.setViewportSize({width,height:900});
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("button",{name:"Open menu"}).click();
  await expect(page.getByRole("navigation",{name:"Mobile navigation"})).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button",{name:"Open menu"})).toBeFocused();
  await page.getByRole("button",{name:"Open menu"}).click();
  await page.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"About"}).click();
  await expect(page).toHaveURL(/about/);
  await page.getByRole("button",{name:"Open menu"}).click();
  await page.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Home"}).click();
  await expect(page).toHaveURL(/\/$/);
  await page.getByRole("button",{name:"Explore in 3D"}).click();
  await expect(page.getByRole("status").filter({hasText:"static study"})).toBeVisible();
  await expect(page.getByRole("img",{name:/Illustrated study/})).toBeVisible();
  const footer=page.getByRole("contentinfo");
  const footerNav=footer.getByRole("navigation",{name:"Footer navigation"});
  await expect(footerNav.getByRole("link",{name:"Home"})).toHaveAttribute("href","/");
  await expect(footerNav.getByRole("link",{name:"Download résumé"})).toHaveAttribute("download","");
  await footer.getByRole("link",{name:"Back to top"}).click();
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(0);
});

test("accessibility scan and desktop tablet mobile screenshots",async({page})=>{
  for(const [width,height,label] of [[1440,1000,"desktop"],[768,1024,"tablet"],[390,844,"mobile"]] as const){
    await page.setViewportSize({width,height});
    await page.goto("/");
    await page.evaluate(async()=>{await document.fonts.ready;for(const img of document.images){img.loading="eager";await img.decode().catch(()=>{});}});
    await page.screenshot({path:`docs/screenshots/home-${label}.png`,fullPage:true});
    await page.screenshot({path:`docs/screenshots/hero-${label}.png`});
    if(label==="desktop")await page.locator(".about-preview").screenshot({path:"docs/screenshots/professional-profile.png"});
    const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
    expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(node=>node.target)}))).toEqual([]);
  }
  for(const path of ["/projects","/projects/the-ivory-residence","/about","/contact"]){
    await page.goto(path);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
    expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(node=>node.target)}))).toEqual([]);
  }
});

test("WebGL unavailable preserves static study",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype,"getContext",{value:function(type:string,...args:unknown[]){
      if(type==="webgl2"||type==="webgl")return null;
      return Reflect.apply(original,this,[type,...args]);
    }});
  });
  await page.goto("/");
  await page.getByRole("button",{name:"Explore in 3D"}).click();
  await expect(page.getByRole("status").filter({hasText:"unavailable"})).toBeVisible();
  await expect(page.getByRole("img",{name:/Illustrated study/})).toBeVisible();
});

test("essential portfolio content without client JavaScript",async({browser})=>{
  const context=await browser.newContext({baseURL:"http://127.0.0.1:3100",javaScriptEnabled:false});
  const page=await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading",{name:"Spaces beyond ordinary."})).toBeVisible();
  await expect(page.getByRole("img",{name:/Illustrated study/})).toBeVisible();
  await page.getByRole("link",{name:"Explore my work"}).click();
  await expect(page.locator(".project-card")).toHaveCount(7);
  await context.close();
});


test("interactive pavilion renders and responds to keyboard controls",async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",args:["--no-sandbox","--enable-unsafe-swiftshader","--use-angle=swiftshader"]});
  try{
    const page=await browser.newPage({baseURL:"http://127.0.0.1:3100",reducedMotion:"no-preference",viewport:{width:1440,height:900}});
    await page.addInitScript(()=>{
      const original=HTMLCanvasElement.prototype.getContext;
      Object.defineProperty(HTMLCanvasElement.prototype,"getContext",{value:function(type:string,options?:Record<string,unknown>){
        if(type==="webgl2")return Reflect.apply(original,this,[type,{...options,failIfMajorPerformanceCaveat:false}]);
        return Reflect.apply(original,this,[type,options]);
      }});
    });
    const errors:string[]=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.goto("/");
    await page.getByRole("button",{name:"Explore in 3D"}).click();
    await expect(page.locator(".study-frame canvas")).toBeVisible({timeout:15000});
    const rotate=page.getByRole("button",{name:"Rotate pavilion right"});
    await rotate.focus();
    await page.keyboard.press("Enter");
    await expect(rotate).toBeFocused();
    await page.screenshot({path:"docs/screenshots/pavilion-interactive.png"});
    await page.getByRole("button",{name:"Return to illustration"}).click();
    await expect(page.getByRole("img",{name:/Illustrated study/})).toBeVisible();
    expect(errors).toEqual([]);
  }finally{await browser.close();}
});
