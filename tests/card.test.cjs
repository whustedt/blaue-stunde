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
    window.stepFrames=(n,ms=100)=>{
      for(let i=0;i<n;i++){
        stamp+=ms;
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
      await base.click('#switch');
      await shot(base,'neujahr-vorher-'+width);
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
    await shot(page,'neujahr-'+width);
    // Sample open sky away from the fireworks, including the static background.
    const [red,green,blue]=await page.evaluate(()=>{
      const [x,y,w,h]=innerWidth<600?[18,95,47,66]:[550,145,130,175];
      const ctx=document.createElement('canvas').getContext('2d');
      ctx.canvas.width=w;
      ctx.canvas.height=h;
      for(const id of ['night','scene'])ctx.drawImage(document.getElementById(id),-x,-y);
      const pixels=ctx.getImageData(0,0,w,h).data;
      const totals=[0,0,0];
      for(let i=0;i<pixels.length;i+=4){
        for(let channel=0;channel<3;channel++)totals[channel]+=pixels[i+channel];
      }
      return totals;
    });
    assert.ok(blue>green&&green>red*1.5,'Der Neujahrshimmel bleibt nachtblau');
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

test('Das Sternbild folgt den Logokacheln und wechselt erst beim nächsten Film den Ort',async t=>{
  for(const [width,height] of [[1280,720],[390,844]]){
    const page=await card(t,width,height,'no-preference',html,true);
    const [first,replay,next]=await page.evaluate(()=>{
      const logo=document.getElementById('logo'),scene=document.getElementById('scene');
      const pixels=logo.getContext('2d').getImageData(0,0,logo.width,logo.height).data;
      const ctx=scene.getContext('2d'),draw=ctx.drawImage,restore=ctx.restore;
      // Map the rendered star centres back into the header logo's alpha mask.
      let mark,scale;
      ctx.drawImage=function(image,x,y,w,h){
        if(image===logo){
          const m=this.getTransform();
          scale=w/logo.width;
          mark={x:m.e/m.a+w*.59,y:m.f/m.d+h*.55,ratio:w/h,stars:0,onTile:0};
        }else if(scale){
          const col=Math.round((x+w/2)/scale),row=Math.round((y+h/2)/scale);
          mark.stars++;
          if(pixels[4*(row*logo.width+col)+3]>222)mark.onTile++;
        }
        return draw.apply(this,arguments);
      };
      ctx.restore=function(){scale=0;restore.call(this)};
      const click=id=>document.getElementById(id).click();
      const seek=document.getElementById('seek');
      function sample(at){
        mark=null;
        seek.value=at;
        seek.dispatchEvent(new Event('input'));
        return mark;
      }
      click('play');click('pause');
      const first=sample(18);
      sample(10);
      const replay=sample(18);
      click('stop');click('play');click('pause');
      return [first,replay,sample(18)];
    });
    assert.ok(first.stars>=50&&first.onTile>=46);
    assert.ok(Math.abs(first.ratio-528/230)<.001);
    assert.deepEqual(first,replay);
    assert.ok(Math.abs(first.x-next.x)>width*.1);
    for(const {x,y} of [first,next])assert.ok(x>0&&x<width&&y>0&&y<height*.18);
    await shot(page,'sternbild-'+width);
  }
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

test('Persönliche Anrede, lange Namen, PNG und Rückkehr zum Teamgruß',async t=>{
  const page=await card(t,320,640);
  const dedication=page.locator('#dedication');
  const name=async(value,expected)=>{
    await page.evaluate(value=>location.hash='name='+encodeURIComponent(value),value);
    await page.waitForFunction(text=>document.getElementById('dedication').textContent===text,expected);
  };
  await name('  María-José  ','Für María-José');
  assert.match(await page.textContent('#words'),/Genieß die freien Tage/);
  await page.evaluate(()=>{
    const draw=CanvasRenderingContext2D.prototype.fillText;
    window.exportText=[];
    CanvasRenderingContext2D.prototype.fillText=function(text,...args){
      window.exportText.push(text);
      return draw.call(this,text,...args);
    };
  });
  await page.tap('#save');
  await Promise.all([page.waitForEvent('download'),page.tap('#still')]);
  const written=await page.evaluate(()=>window.exportText);
  assert.ok(written.includes('FÜR MARÍA-JOSÉ')&&written.includes('Genieß die freien Tage.'));
  await name('Anna-Sophia von Eichenwald','Für Anna-Sophia von Eichenwald');
  assert.ok(await dedication.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert.ok(await page.locator('#switch').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight));
  await shot(page,'anrede-mobil');
  await name('<img src=x onerror=alert(1)>','Für unser Team');
  assert.match(await page.textContent('#words'),/Genießt die freien Tage/);
  assert.equal(await page.locator('#dedication img').count(),0);
});

test('Mitternacht schaltet die geöffnete Karte genau einmal nach Ortszeit um',async t=>{
  const page=await card(t,800,520,'reduce',html,false,'2026-12-31T22:59:59.600Z');
  assert.equal(await page.textContent('#second'),'Weihnachten');
  await page.clock.setFixedTime(new Date('2026-12-31T23:00:00Z'));
  await page.waitForFunction(()=>document.getElementById('second').textContent==='neues Jahr');
  await page.click('#switch');
  await page.evaluate(()=>window.dispatchEvent(new Event('pageshow')));
  await page.waitForTimeout(500);
  assert.equal(await page.textContent('#second'),'Weihnachten');
});

test('Mitternacht nach Rückkehr in den Tab respektiert eine Film-Pause',async t=>{
  const page=await card(t,900,600,'no-preference',html,true,'2026-12-31T22:58:00Z');
  await page.evaluate(()=>{
    window.stepFrames(28);
    document.getElementById('play').click();
    document.getElementById('pause').click();
  });
  await page.clock.setFixedTime(new Date('2026-12-31T23:00:02Z'));
  await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
  assert.ok(await page.isVisible('#player'));
  assert.equal(await page.evaluate(()=>window.stepFrames(3)),0);
  await page.keyboard.press('Escape');
  await page.evaluate(()=>window.stepFrames(6));
  assert.equal(await page.textContent('#second'),'Weihnachten');
  await shot(page,'innehalten');
  await page.evaluate(()=>window.stepFrames(22));
  assert.equal(await page.textContent('#second'),'neues Jahr');
  await shot(page,'mitternacht');
});

test('Winterpanorama füllt das Hochformat und lässt sich mit Touch und Tastatur schließen',async t=>{
  const page=await card(t,390,844);
  await page.tap('#cinema');
  assert.ok(await page.isHidden('header')&&await page.isHidden('#copy')&&await page.isHidden('#treeStar'));
  assert.equal(await page.evaluate(()=>document.activeElement.id),'leave');
  assert.equal(await page.locator('#scene').evaluate(el=>el.getBoundingClientRect().height),844);
  await shot(page,'panorama-mobil');
  await page.touchscreen.tap(155,205);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'cinema');
  assert.equal(await page.getAttribute('#sound','aria-pressed'),'false');
  await page.keyboard.press('k');
  await page.keyboard.press('m');
  await page.waitForFunction(()=>document.getElementById('sound').getAttribute('aria-pressed')==='true');
  await page.keyboard.press('Escape');
  assert.ok(await page.isVisible('#switch'));
  assert.equal(await page.getAttribute('#sound','aria-pressed'),'true');
  await page.tap('#sound');
});

test('Sternbild und Winterpanorama im Zeitverlauf, Herz schimmert beim Auflösen',async t=>{
  const page=await card(t,1280,720,'no-preference',html,true);
  await page.evaluate(()=>{
    window.stepFrames(28);
    document.getElementById('logoButton').click();
    window.stepFrames(29);
  });
  await shot(page,'herz-gold');
  await page.keyboard.press('k');
  await page.waitForSelector('#card.panorama',{state:'attached'});
  await page.evaluate(()=>window.stepFrames(146));
  await shot(page,'sternbild-panorama');
  await page.keyboard.press('k');
  await page.waitForSelector('#copy',{state:'visible'});
  assert.equal(await page.textContent('#second'),'Weihnachten');
});

test('Nach dem Film klingt die Musik aus und die Seeatmosphäre bleibt erhalten',async t=>{
  const page=await card(t,800,520,'no-preference',html,true);
  const result=await page.evaluate(async()=>{
    let ctx,loops=0;
    const chord=[];
    const noteStart=OscillatorNode.prototype.start;
    OscillatorNode.prototype.start=function(at){
      if(this.frequency.value>100)chord.push([this.frequency.value,at]);
      return noteStart.call(this,at);
    };
    window.AudioContext=class extends OfflineAudioContext{
      constructor(){super(1,5*44100,44100);ctx=this}
      async resume(){}
    };
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      if(this.loop)loops++;
      return start.apply(this,args);
    };
    const click=id=>document.getElementById(id).click();
    window.stepFrames(28);
    click('play');click('pause');
    const seek=document.getElementById('seek');
    seek.value=16.5;
    seek.dispatchEvent(new Event('input'));
    seek.dispatchEvent(new Event('change'));
    await document.getElementById('sound').onclick();
    click('pause');
    const data=(await ctx.startRendering()).getChannelData(0);
    window.stepFrames(3);
    const rms=(a,b)=>Math.sqrt(data.slice(a*44100,b*44100).reduce((sum,x)=>sum+x*x,0)/((b-a)*44100));
    return {chord,loops,music:rms(.1,1.3),lake:rms(3.75,4.85),finished:document.getElementById('player').hidden};
  });
  assert.equal(result.finished,true);
  assert.equal(result.loops,1);
  // From 16.50 s the final willow and its chord begin 150 ms later, plus 15 ms audio lead.
  assert.ok(result.chord.some(([hz,t])=>Math.abs(hz-146.83)<.02&&Math.abs(t-.165)<.001));
  assert.ok(result.chord.some(([hz,t])=>Math.abs(hz-659.26)<.02&&Math.abs(t-.425)<.001));
  assert.ok(result.lake>.0001&&result.music>result.lake*2,JSON.stringify(result));
});

test('Das erste goldene Feuerwerk erhellt den Schnee, auch nach Zurückspulen',async t=>{
  const page=await card(t,900,600,'no-preference',html,true);
  const frames=await page.evaluate(()=>{
    document.getElementById('play').click();
    document.getElementById('pause').click();
    const seek=document.getElementById('seek');
    const scene=document.getElementById('scene'),ctx=scene.getContext('2d');
    const scale=scene.width/900;
    function red(x,y,w,h){
      const pixels=ctx.getImageData(x*scale,y*scale,w*scale,h*scale).data;
      let total=0;
      for(let i=0;i<pixels.length;i+=4)total+=pixels[i]*pixels[i+3]/255;
      return total;
    }
    return [10.3,13.1,13.35,14.2,13.35].map(at=>{
      seek.value=at;
      seek.dispatchEvent(new Event('input'));
      return {pines:red(4,360,62,136),sky:red(450,90,120,165)};
    });
  });
  const [christmas,before,peak,after,replay]=frames;
  assert.ok(peak.pines>before.pines+20000&&peak.pines>after.pines+20000);
  assert.ok(before.sky>christmas.sky);
  assert.deepEqual(replay,peak);
});

test('Langes Drücken zeigt Wunschstern und Danke, Ziehen bricht die Geste ab',async t=>{
  const page=await card(t,390,844);
  const star=page.locator('#treeStar'),logo=page.locator('#logoButton');
  const read=()=>page.locator('#scene').evaluate(canvas=>canvas.toDataURL());
  const before=await read();
  const box=await logo.boundingBox();
  await page.mouse.move(box.x+18,box.y+15);
  await page.mouse.down();
  await page.mouse.move(box.x+50,box.y+15);
  await page.mouse.up();
  assert.ok(await read()===before);
  await star.press('Space',{delay:850});
  assert.ok(await read()!==before);
  assert.equal(await star.evaluate(el=>el.classList.contains('lit')),false);
  await shot(page,'wunschstern');
  await star.press('Enter');
  assert.ok(await star.evaluate(el=>el.classList.contains('lit')));
  assert.ok(await read()===before,'Ein kurzer Druck beendet den statischen Wunschstern');
  // A real touch sequence also generates a follow-up click on release.
  const touch=await page.context().newCDPSession(page);
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+36,y:box.y+16}]});
  await page.waitForTimeout(850);
  await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await star.waitFor({state:'hidden'});
  const outsideHeart=()=>page.evaluate(()=>{
    const data=document.getElementById('scene').getContext('2d').getImageData(38,195,66,100).data;
    let lit=0;
    for(let i=3;i<data.length;i+=4)if(data[i]>200)lit++;
    return lit;
  });
  assert.ok(await outsideHeart()>900);
  await shot(page,'danke');
  await star.waitFor();
  await logo.tap();
  assert.ok(await outsideHeart()<250);
});

test('4K-PNGs in beiden Ausrichtungen enthalten den persönlichen Gruß',async t=>{
  const page=await card(t,390,844);
  await page.evaluate(()=>{
    location.hash='name=Lena';
    const write=CanvasRenderingContext2D.prototype.fillText;
    window.labels=[];
    CanvasRenderingContext2D.prototype.fillText=function(text,...args){
      window.labels.push(text);
      write.call(this,text,...args);
    };
  });
  await page.waitForFunction(()=>document.querySelector('#dedication').textContent==='Für Lena');
  for(const [id,w,h,name] of [['portrait4k',2160,3840,'Weihnachten-2026-4K-Hochformat.png'],
    ['landscape4k',3840,2160,'Neujahr-2027-4K.png']]){
    await page.tap('#save');
    const [download]=await Promise.all([page.waitForEvent('download',{timeout:30000}),page.tap('#'+id)]);
    assert.equal(download.suggestedFilename(),name);
    const file=fs.readFileSync(await download.path());
    assert.deepEqual([file.readUInt32BE(16),file.readUInt32BE(20)],[w,h]);
    assert.ok(file.length>1000000);
    const labels=await page.evaluate(()=>window.labels.splice(0));
    assert.ok(labels.includes('FÜR LENA')&&labels.includes(w<h?'Weihnachten':'neues Jahr'));
    fs.writeFileSync('screenshots/'+name,file);
    await page.tap('#switch');
  }
});

test('Nach stabilen Bildzeiten kehrt die Auflösung in zwei Stufen zurück',async t=>{
  const page=await card(t,1100,680,'no-preference',html,true);
  await page.keyboard.press('k');
  await page.waitForSelector('#card.panorama',{state:'attached'});
  const widths=await page.evaluate(()=>{
    const view=document.getElementById('scene'),full=view.width;
    window.stepFrames(13);
    const low=view.width;
    window.stepFrames(61,50);
    const medium=view.width;
    window.stepFrames(76,40);
    return [full,low,medium,view.width];
  });
  const [full,low,medium,restored]=widths;
  assert.ok(low<medium&&medium<full,JSON.stringify(widths));
  assert.equal(restored,full);
});

test('Lichtimpulse, Sternblüten und Schlussweide bleiben beim Spulen synchron',async t=>{
  const page=await card(t,960,600,'no-preference',html,true);
  await page.evaluate(()=>{
    document.querySelector('#play').click();document.querySelector('#pause').click();
    window.at=at=>{
      const seek=document.querySelector('#seek');
      seek.value=at;seek.dispatchEvent(new Event('input'));
      const c=document.querySelector('#scene');
      const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      return pixels.reduce((sum,v)=>sum+v,0);
    };
  });
  for(const [at,name] of [[10.95,'impuls-gold'],[14.15,'sternbluete'],[15.15,'kaskade'],
    [17.45,'schlussweide'],[18.75,'nachglut']]){
    const first=await page.evaluate(at=>window.at(at),at);
    await shot(page,name);
    const repeat=await page.evaluate(at=>{window.at(8);return window.at(at)},at);
    assert.equal(first,repeat);
  }
});
