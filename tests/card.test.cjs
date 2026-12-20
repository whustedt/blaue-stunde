const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');

const url='http://localhost:8080/blaue-stunde/';
const html=fs.readFileSync('../index.html','utf8');
const errors=[];
let browser;

before(async()=>{
  fs.mkdirSync('screenshots',{recursive:true});
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
});
after(async()=>{
  await browser.close();
  assert.deepEqual(errors,[]);
});

async function card(t,width,height,reducedMotion='reduce',content=html,slow=false){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:slow?2:1,reducedMotion,hasTouch:width<600});
  t.after(()=>page.close());
  page.setDefaultTimeout(10000);
  page.on('pageerror',err=>errors.push(err.message));
  await page.route('**/*',route=>route.request().url()===url
    ?route.fulfill({contentType:'text/html',body:content}):route.abort());
  if(slow)await page.addInitScript(()=>{
    // Simulate 10 fps regardless of the CI runner's speed.
    let stamp=0;
    const queue=[];
    window.requestAnimationFrame=fn=>queue.push(fn);
    window.stepFrames=n=>{
      for(let i=0;i<n;i++){
        stamp+=100;
        queue.splice(0).forEach(fn=>fn(stamp));
      }
      return queue.length;
    };
  });
  await page.goto(url);
  await page.waitForFunction(()=>document.querySelector('#scene').width!==300,null,{polling:50});
  await page.evaluate(()=>document.fonts.ready);
  return page;
}

const shot=(page,name)=>page.screenshot({path:'screenshots/'+name+'.png'});

test('Vorschaubild und Pages-URL',async t=>{
  const page=await card(t,1200,630);
  const meta=key=>page.locator('meta[property="og:'+key+'"]').getAttribute('content');
  const pages='https://whustedt.github.io/blaue-stunde/';
  assert.equal(await meta('url'),pages);
  assert.equal(await meta('image'),pages+'vorschau.jpg');
  assert.ok(await meta('image:alt'));
  const src='data:image/jpeg;base64,'+fs.readFileSync('../vorschau.jpg','base64');
  const size=await page.evaluate(async src=>{
    const image=new Image();
    image.src=src;
    await image.decode();
    return [image.width,image.height];
  },src);
  assert.deepEqual(size,[1200,630]);
});

for(const [width,height] of [[1280,720],[390,844]]){
  test('Stern, Motivwechsel und PNG bei '+width+' × '+height,async t=>{
    if(process.env.BASE_HTML){
      const base=await card(t,width,height,'reduce',fs.readFileSync(process.env.BASE_HTML,'utf8'));
      await shot(base,'vorher-'+width);
    }
    const page=await card(t,width,height);
    const star=page.locator('#treeStar');
    await star.waitFor();
    await shot(page,'nachher-'+width);
    if(width<600)await star.tap();
    else await star.press('Enter');
    await page.locator('#thanks.visible').waitFor();
    assert.match(await page.textContent('#thanks'),/Danke/);
    if(width<600)await shot(page,'stern-mobil');
    await page.click('#switch');
    assert.equal(await page.textContent('#second'),'neues Jahr');
    assert.ok(await star.isHidden());
    assert.equal(await page.locator('#thanks.visible').count(),0);
    await page.click('#save');
    const [download]=await Promise.all([page.waitForEvent('download'),page.click('#still')]);
    assert.equal(download.suggestedFilename(),'Neujahr-2027.png');
    const file=fs.readFileSync(await download.path());
    assert.deepEqual([file.readUInt32BE(16),file.readUInt32BE(20)],[1920,1080]);
    await page.keyboard.press('ArrowLeft');
    await star.waitFor();
    await page.click('#play');
    await page.click('#pause');
    await page.locator('#seek').fill('14');
    assert.equal(await page.textContent('#second'),'neues Jahr');
    assert.ok(await star.isHidden());
    await page.click('#pause');
    await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>14);
    await page.keyboard.press('Escape');
    assert.ok(await page.isHidden('#player'));
  });
}

test('Aufbau nur beim ersten Aufruf, Sternenregen und Jahreswechsel',async t=>{
  const page=await card(t,1280,720,'no-preference');
  const star=page.locator('#treeStar');
  assert.ok(await star.isHidden());
  await star.waitFor();
  await star.click();
  await page.waitForTimeout(1000);
  await shot(page,'stern');
  await page.click('#switch');
  await page.waitForFunction(()=>document.querySelector('#second').textContent==='neues Jahr');
  await page.waitForTimeout(1650);
  await shot(page,'feuerwerk');
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('#scene').width!==300,null,{polling:50});
  assert.ok(await star.isVisible());
});

test('Langsame Frames senken das Pixelbudget, ruhende Karte stoppt',async t=>{
  const page=await card(t,900,600,'no-preference',html,true);
  const pixels=()=>page.evaluate(()=>document.querySelector('#scene').width);
  const original=await pixels();
  await page.evaluate(()=>window.stepFrames(13));
  assert.ok(await pixels()<original);
  await shot(page,'aufbau');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>!document.querySelector('#treeStar').hidden,null,{polling:50});
  assert.equal(await page.evaluate(()=>window.stepFrames(2)),0);
});
