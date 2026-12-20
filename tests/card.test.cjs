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

async function card(t,width,height,reducedMotion='reduce',content=html,slow=false,date='2026-12-24T12:00:00Z'){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:slow?2:1,reducedMotion,hasTouch:width<600,timezoneId:'Europe/Berlin'});
  t.after(()=>page.close());
  await page.clock.setFixedTime(new Date(date));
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
    assert.ok(await star.evaluate(el=>el.classList.contains('lit')));
    if(width<600)await shot(page,'stern-mobil');
    await page.click('#switch');
    assert.equal(await page.textContent('#second'),'neues Jahr');
    assert.ok(await star.isHidden());
    assert.ok(await star.evaluate(el=>!el.classList.contains('lit')));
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

test('Nach Filmstopp in Pause läuft der Motivwechsel wieder',async t=>{
  const page=await card(t,800,500,'no-preference',html,true);
  await page.evaluate(()=>window.stepFrames(28));
  for(const stop of ['Escape','button']){
    const result=await page.evaluate(stop=>{
      const click=id=>document.getElementById(id).click();
      click('play');
      click('pause');
      const paused=window.stepFrames(2);
      if(stop==='Escape')document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));
      else click('stop');
      click('switch');
      const running=window.stepFrames(30);
      return [paused,running,document.getElementById('second').textContent];
    },stop);
    assert.deepEqual(result,[0,1,'neues Jahr']);
  }
});

test('Klickblitze spiegeln sich auch am linken Rand und hoch am Himmel',async t=>{
  const page=await card(t,900,600,'no-preference',html,true);
  // Compare identical frames with and without clicks. Neither burst reaches the lake directly.
  async function sample(click){
    return page.evaluate(click=>{
      const canvas=document.getElementById('scene');
      window.stepFrames(28);
      if(click){
        for(const [clientX,clientY] of [[85,145],[525,72]]){
          canvas.dispatchEvent(new MouseEvent('click',{clientX,clientY,bubbles:true}));
        }
      }
      window.stepFrames(2);
      const ctx=canvas.getContext('2d');
      return [85,525].map(x=>{
        const data=ctx.getImageData((x-70)*canvas.width/900,Math.ceil(canvas.height*.831),
          Math.floor(140*canvas.width/900),Math.floor(canvas.height*.165)).data;
        return data.reduce((sum,v)=>sum+v,0);
      });
    },click);
  }
  const base=await sample(false);
  await page.evaluate(()=>sessionStorage.clear());
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('#scene').width!==300,null,{polling:50});
  const lit=await sample(true);
  await shot(page,'spiegelung');
  for(const i of [0,1])assert.ok(lit[i]>base[i]+50000,'Helligkeitszuwachs '+(lit[i]-base[i]));
});

test('Lokale Mitternacht bestimmt das Startmotiv, Weihnachten bleibt erreichbar',async t=>{
  for(const [date,expected] of [['2026-12-31T22:59:59Z','Weihnachten'],['2026-12-31T23:00:00Z','neues Jahr']]){
    const page=await card(t,390,844,'reduce',html,false,date);
    assert.equal(await page.textContent('#second'),expected);
    if(expected==='neues Jahr'){
      const scene=page.locator('#scene');
      const original=await scene.screenshot();
      await page.tap('#logoButton');
      assert.notDeepEqual(await scene.screenshot(),original);
      await shot(page,'herz-mobil');
      await page.tap('#switch');
      assert.ok(await page.isVisible('#treeStar'));
    }
  }
});

test('Logo, Herz, Wellen und Sternschnuppe im Zeitverlauf',async t=>{
  const page=await card(t,900,600,'no-preference',html,true);
  const step=n=>page.evaluate(n=>window.stepFrames(n),n);
  const opaque=(x,y,w,h)=>page.evaluate(([x,y,w,h])=>{
    const canvas=document.getElementById('scene'),scale=canvas.width/900;
    const data=canvas.getContext('2d').getImageData(x*scale,y*scale,w*scale,h*scale).data;
    let pixels=0;
    for(let i=3;i<data.length;i+=4)if(data[i]>160)pixels++;
    return pixels*4/data.length;
  },[x,y,w,h]);
  await step(9);
  assert.ok(await opaque(110,80,330,200)<.001,'Freier Himmel zwischen Logo und Baum');
  await shot(page,'logo');
  await step(19);
  await page.evaluate(()=>document.querySelector('#logoButton').click());
  await step(15);
  assert.ok(await page.isHidden('#treeStar'));
  assert.ok(await opaque(616,251,74,57)<.01,'Die Mitte des Herzens bleibt frei');
  assert.ok(await opaque(545,195,216,185)>.025,'Die Kontur ist sichtbar');
  await shot(page,'herz');
  await step(26);
  assert.ok(await page.isVisible('#treeStar'));
  await shot(page,'sternschnuppe');
  await page.evaluate(()=>{
    const canvas=document.getElementById('scene');
    canvas.dispatchEvent(new MouseEvent('click',{clientX:655,clientY:550,bubbles:true}));
    canvas.dispatchEvent(new PointerEvent('pointermove',{clientX:400,clientY:404,bubbles:true}));
  });
  await step(2);
  await shot(page,'impuls');
  await step(2);
  await shot(page,'see');
});

test('Sternschnuppen variieren zwischen Aufrufen und bleiben beim Spulen auf ihrer Bahn',async t=>{
  async function sky(seed){
    const content=html.replace('<head>','<head><script>Math.random=()=>'+seed+'</script>');
    const page=await card(t,900,600,'no-preference',content,true);
    return page.evaluate(()=>{
      document.getElementById('play').click();
      document.getElementById('pause').click();
      const seek=document.getElementById('seek');
      const canvas=document.getElementById('scene'),ctx=canvas.getContext('2d');
      const sample=position=>{
        seek.value=position;
        seek.dispatchEvent(new Event('input'));
        return [250,690].map(x=>{
          const data=ctx.getImageData(x*2,0,x===250?640:420,410).data;
          return data.reduce((sum,v)=>sum+v,0);
        });
      };
      return [sample(4.8),sample(3),sample(4.8)];
    });
  }
  const left=await sky(.2),right=await sky(.8);
  assert.deepEqual(left[0],left[2]);
  assert.deepEqual(right[0],right[2]);
  assert.deepEqual(left[1],right[1]);
  assert.ok(left[0][0]>right[0][0]&&left[0][1]<right[0][1]);
});

test('Eine kleine Welle bewegt nur die nahe Spiegelung und klingt rasch ab',async t=>{
  async function water(tap){
    const page=await card(t,900,600,'no-preference',html,true);
    return page.evaluate(tap=>{
      window.stepFrames(28);
      const canvas=document.getElementById('scene');
      const ctx=canvas.getContext('2d'),scale=canvas.width/900;
      const opacity=(x,width)=>{
        const data=ctx.getImageData(x*scale,530*scale,width*scale,40*scale).data;
        let sum=0;
        for(let i=3;i<data.length;i+=4)sum+=data[i];
        return sum*4/data.length;
      };
      if(tap)canvas.dispatchEvent(new MouseEvent('click',{clientX:655,clientY:550,bubbles:true}));
      window.stepFrames(4);
      const near=opacity(610,90),far=opacity(702,50);
      window.stepFrames(9);
      return {near,far,after:opacity(545,220)};
    },tap);
  }
  const still=await water(false),tapped=await water(true);
  assert.ok(tapped.near>still.near+1&&tapped.near<still.near+30);
  assert.equal(tapped.far,still.far);
  assert.equal(tapped.after,still.after);
});

test('Beim Tippen auf den See erklingt nur mit Ton ein einzelnes leises Ping',async t=>{
  const page=await card(t,900,600);
  const taps=await page.evaluate(async()=>{
    const canvas=document.getElementById('scene'),sound=document.getElementById('sound');
    const start=OscillatorNode.prototype.start;
    const ramp=AudioParam.prototype.exponentialRampToValueAtTime;
    const notes=[],levels=[];
    OscillatorNode.prototype.start=function(...args){
      notes.push(this.frequency.value);
      return start.apply(this,args);
    };
    AudioParam.prototype.exponentialRampToValueAtTime=function(value,time){
      levels.push(value);
      return ramp.call(this,value,time);
    };
    function tap(){
      notes.length=levels.length=0;
      // Fast taps should not stack notes.
      for(let i=0;i<2;i++)canvas.dispatchEvent(new MouseEvent('click',{clientX:655,clientY:550,bubbles:true}));
      return {notes:[...notes],peak:Math.max(0,...levels)};
    }
    const before=tap();
    await sound.onclick();
    const enabled=tap();
    await sound.onclick();
    return {before,enabled,after:tap()};
  });
  assert.deepEqual(taps.before.notes,[]);
  assert.deepEqual(taps.enabled.notes,[880]);
  assert.ok(taps.enabled.peak>0&&taps.enabled.peak<.015);
  assert.deepEqual(taps.after.notes,[]);
});

test('Nach Inaktivität blenden sich die Bedienelemente aus und wachen wieder auf',async t=>{
  const page=await card(t,390,844);
  await page.waitForSelector('#card.ambient');
  await page.touchscreen.tap(155,205);
  assert.equal(await page.locator('#card.ambient').count(),0);
  await page.tap('#switch');
  assert.equal(await page.textContent('#second'),'neues Jahr');
});

test('Film mit Ton, Kamerafahrt, Pause und Rückkehr zur Karte',async t=>{
  const page=await card(t,900,600,'no-preference');
  await page.click('#sound');
  assert.equal(await page.getAttribute('#sound','aria-pressed'),'true');
  await page.click('#play');
  await page.click('#pause');
  await page.locator('#seek').fill('13.55');
  assert.equal(await page.textContent('#second'),'neues Jahr');
  const transform=()=>page.locator('#scene').evaluate(el=>el.style.transform);
  assert.match(await transform(),/scale/);
  await page.click('#pause');
  await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>14);
  await page.click('#stop');
  assert.equal(await transform(),'');
  await page.click('#sound');
  assert.equal(await page.getAttribute('#sound','aria-pressed'),'false');
});
