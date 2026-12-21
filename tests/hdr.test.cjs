const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');

const html=fs.readFileSync('../index.html','utf8');
async function openCard(t,setup,args=[]){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args});
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:640,height:400},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  t.after(()=>assert.deepEqual(errors,[]));
  await page.clock.setFixedTime(new Date('2026-12-24T12:00:00Z'));
  await page.addInitScript(setup);
  const url='http://localhost:8080/blaue-stunde/';
  await page.route('**/*',r=>r.request().url()===url?r.fulfill({contentType:'text/html',body:html}):r.abort());
  await page.goto(url);
  await page.waitForFunction(()=>document.querySelector('#scene').width===640);
  return page;
}

test('SDR startet ohne GPU und bleibt bei verweigertem HDR-Zugriff bedienbar',async t=>{
  const page=await openCard(t,()=>{
    const media=window.matchMedia.bind(window);
    const range=media('not all');
    window.matchMedia=q=>q==='(dynamic-range: high)'?range:media(q);
    window.requests=0;
    Object.defineProperty(navigator,'gpu',{value:{
      async requestAdapter(){window.requests++;throw Error('GPU unavailable')}
    }});
    window.connectDisplay=()=>{
      Object.defineProperty(range,'matches',{value:true});
      range.dispatchEvent(new Event('change'));
    };
  });
  assert.equal(await page.evaluate(()=>window.requests),0);
  const scene=()=>page.locator('#scene').evaluate(canvas=>canvas.toDataURL());
  const before=await scene();
  await page.evaluate(()=>window.connectDisplay());
  assert.equal(await page.evaluate(()=>window.requests),1);
  assert.ok(await scene()===before);
  await page.click('#switch');
  assert.equal(await page.textContent('#second'),'neues Jahr');
  assert.equal(await page.locator('#hdr').count(),0);
});

test('WebGPU zeichnet nur Lichtspitzen über SDR-Weiß und verkraftet Geräteverlust',async t=>{
  const page=await openCard(t,()=>{
    const media=window.matchMedia.bind(window);
    window.matchMedia=q=>media(q==='(dynamic-range: high)'?'all':q);
    // Headless Linux has no HDR monitor. Keep the actual WGSL pipeline and
    // render to a readable GPU texture instead of presenting it on a display.
    const configure=GPUCanvasContext.prototype.configure;
    GPUCanvasContext.prototype.configure=function(config){
      configure.call(this,config);
      const {device,format}=config;
      const target=device.createTexture({
        size:[this.canvas.width,this.canvas.height],format,
        usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC
      });
      this.getCurrentTexture=()=>target;
      window.loseDevice=()=>device.destroy();
      window.measure=async()=>{
        const size=target.width*target.height*8;
        const buffer=device.createBuffer({size,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});
        const encoder=device.createCommandEncoder();
        encoder.copyTextureToBuffer({texture:target},{buffer,bytesPerRow:8*target.width},[target.width,target.height]);
        device.queue.submit([encoder.finish()]);
        await buffer.mapAsync(GPUMapMode.READ);
        const data=new Uint16Array(buffer.getMappedRange());
        let lit=0,above=0;
        for(let i=0;i<data.length;i+=4){
          if(data[i+3])lit++;
          // 0x3c00 is 1.0 in positive IEEE 754 binary16.
          if(Math.max(data[i],data[i+1],data[i+2])>0x3c00)above++;
        }
        buffer.unmap();buffer.destroy();
        return {lit,above};
      };
    };
  },['--enable-unsafe-webgpu','--enable-unsafe-swiftshader','--use-angle=swiftshader']);
  const layer=page.locator('#hdr');
  await layer.waitFor();
  assert.equal(await layer.evaluate(el=>el.getContext('webgpu').getConfiguration().toneMapping.mode),'extended');
  const star=await page.evaluate(()=>window.measure());
  assert.ok(star.above>0&&star.lit<640*400*.04);
  await page.click('#play');
  await page.click('#pause');
  await page.locator('#seek').fill('13.35');
  const burst=await page.evaluate(()=>window.measure());
  assert.ok(burst.above>0&&burst.lit<640*400*.04);
  await page.locator('#seek').fill('0');
  assert.deepEqual(await page.evaluate(()=>window.measure()),{lit:0,above:0});
  await page.locator('#seek').fill('13.35');
  assert.deepEqual(await page.evaluate(()=>window.measure()),burst);
  await page.evaluate(()=>window.loseDevice());
  await layer.waitFor({state:'detached'});
  await page.click('#stop');
  await page.click('#switch');
  assert.equal(await page.textContent('#second'),'Weihnachten');
});
