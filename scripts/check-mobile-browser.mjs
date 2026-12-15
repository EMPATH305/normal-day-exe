import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync,readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve,sep} from 'node:path';
import {createServer} from 'node:http';
const root=resolve(new URL('..',import.meta.url).pathname);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const browser=['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/snap/bin/chromium'].find(existsSync);
assert(browser,'Chrome/Chromium required for actual phone viewport checks');

const server=createServer((req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const f=resolve(root,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname));
  if(!f.startsWith(root+sep))throw Error('Unsafe path');
  const type=f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html';
  const bytes=readFileSync(f);
  res.writeHead(200,{'Content-Type':type+';charset=utf-8','Cache-Control':'no-store'});
  res.end(bytes);
 }catch(e){if(!res.headersSent)res.writeHead(404);res.end('Not found')}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const httpPort=server.address().port;
const dir=mkdtempSync(join(tmpdir(),'real-city-phone-'));
const proc=spawn(browser,['--headless=new','--no-sandbox','--disable-gpu','--no-first-run',
 '--no-default-browser-check','--disable-dev-shm-usage','--remote-allow-origins=*','--remote-debugging-port=0',
 '--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
let ws;
try{
 let port;
 for(let i=0;i<300;i++){
  if(proc.exitCode!==null)throw Error('Chrome exited before debugging became available');
  try{port=Number(readFileSync(join(dir,'DevToolsActivePort'),'utf8').split('\n')[0]);if(port)break}catch{}
  await sleep(100);
 }
 assert(port,'Chromium debugging port not available');
 const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 const tab=pages.find(p=>p.type==='page');assert(tab,'Chrome did not open a page');
 ws=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((ok,no)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',no,{once:true})});
 let seq=0;const waiting=new Map();
 ws.addEventListener('message',e=>{const d=JSON.parse(e.data);if(!d.id)return;
  const pair=waiting.get(d.id);if(!pair)return;waiting.delete(d.id);
  d.error?pair[1](new Error(d.error.message)):pair[0](d.result);
 });
 const send=(method,params={})=>new Promise((ok,no)=>{
  const id=++seq;waiting.set(id,[ok,no]);ws.send(JSON.stringify({id,method,params}));
 });
 const evaluate=async expression=>{
  const x=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(x.exceptionDetails)throw Error('In-page JS: '+x.exceptionDetails.text);
  return x.result.value;
 };
 const evalJSON=async code=>JSON.parse(await evaluate('JSON.stringify(('+code+'))'));
 const phone=async(w,h)=>{
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:3,mobile:true});
  await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
  await sleep(150);
 };
 await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
 // Keep browser acceptance deterministic: authentication must never touch the
 // real classroom database, and CDN outages must not block solo entry.
 await send('Network.setBlockedURLs',{urls:['https://www.gstatic.com/*','https://fonts.googleapis.com/*','https://fonts.gstatic.com/*']});
 await phone(390,844);
 await send('Page.navigate',{url:'http://127.0.0.1:'+httpPort+'/free-city/'});
 let loaded=false;
 for(let i=0;i<70;i++){
  await sleep(100);
  loaded=await evaluate("document.readyState==='complete'&&document.querySelectorAll('#og button').length>0");
  if(loaded)break;
 }
 assert(loaded,'Real game did not finish booting offline (phone portrait)');
 const portrait=await evalJSON(`(()=>{
  const box=id=>{const r=document.getElementById(id).getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};
  return{coarse:matchMedia('(pointer:coarse)').matches,rot:getComputedStyle(document.getElementById('rotov')).display,
   card:box('cr'),preview:box('pv'),go:box('go'),online:getComputedStyle(document.getElementById('touchHelpToggle')).display,
   gameWidth:document.getElementById('w').width}
 })()`);
 assert(portrait.coarse,'Mobile emulation must activate touch-specific CSS');
 assert.equal(portrait.rot,'none','Phone rotation wall still blocks entry');
 assert(portrait.preview.w>=75&&portrait.go.w>=150,'Character selector is too small in portrait');
 assert(portrait.gameWidth>0,'Game world canvas did not render');
 assert.notEqual(portrait.online,'none','Touch help must be available on phones');
 await evaluate("document.getElementById('hud').hidden=false");
 await sleep(100);
 const guide=await evalJSON(`({opened:!document.getElementById('touchHelp').hidden,
   text:document.getElementById('touchHelpMove').textContent})`);
 assert(guide.opened&&guide.text.includes('搖桿'),'Mobile entry should show joystick help');
 await evaluate("document.getElementById('touchHelpClose').click()");
 assert(await evaluate("document.getElementById('touchHelp').hidden"),'Help must dismiss');
 await evaluate(`(()=>{
  document.getElementById('scn').hidden=false;
  document.getElementById('sdlg').hidden=false;
  document.getElementById('sdt').textContent='這是一段示範對話，手機必須能清楚閱讀。';
  return true;
 })()`);
 await sleep(150);
 const portraitScene=await evalJSON(`(()=>{
  const r=id=>{const b=document.getElementById(id).getBoundingClientRect();return{left:b.left,top:b.top,right:b.right,bottom:b.bottom,width:b.width,height:b.height}};
  return{video:r('scv'),dialog:r('sdlg'),viewport:[innerWidth,innerHeight]}
 })()`);
 assert(portraitScene.video.width>=360,'Portrait first-person image is too small');
 assert(portraitScene.dialog.top>=portraitScene.video.bottom-5,'Portrait dialogue covers the interactive game image');
 assert(portraitScene.dialog.bottom<=portraitScene.viewport[1]+2,'Portrait dialogue exceeds the viewport');
 await phone(844,390);
 const landscape=await evalJSON(`(()=>{
  const r=id=>{const b=document.getElementById(id).getBoundingClientRect();return{left:b.left,top:b.top,right:b.right,bottom:b.bottom,width:b.width,height:b.height}};
  return{coarse:matchMedia('(pointer:coarse)').matches,rotate:getComputedStyle(document.getElementById('rotov')).display,
    screen:[innerWidth,innerHeight],video:r('scv'),dialog:r('sdlg'),inventory:r('sinv')}
 })()`);
 assert(landscape.coarse,'Landscape touch emulation was lost');
 assert.equal(landscape.rotate,'none','Landscape mode is unexpectedly blocked');
 assert(landscape.video.width>=370,'Landscape world scene did not receive usable space');
 assert(landscape.dialog.left>=landscape.video.right-5,'Landscape dialog obscures the interactive game canvas');
 assert(landscape.dialog.bottom<=landscape.screen[1]+2,'Landscape dialog overflows the device');
 await evaluate("document.getElementById('sdlg').hidden=true");
 await sleep(150);
 const explore=await evalJSON(`(()=>{const r=document.getElementById('scv').getBoundingClientRect();return {width:r.width,height:r.height}})()`);
 assert(explore.width>=650,'Landscape exploration should use the available height');
 assert(explore.width>landscape.video.width,'Closing dialogue should enlarge the scene');
 await evaluate("document.getElementById('sdlg').hidden=false");
 await sleep(150);
 assert(await evaluate("parseFloat(getComputedStyle(document.getElementById('sdt')).fontSize)>=16"),'Landscape dialogue text too small');
 await evaluate(`(()=>{const m=document.getElementById('rmod');m.className='rmod phone';m.hidden=false;document.getElementById('rmc').innerHTML='<h2>Schedule</h2>'+Array.from({length:25},()=>'<p>Schedule details</p>').join('');document.getElementById('rmb').innerHTML='<button class="sop">Continue</button>';return true})()`);
 for(const [w,h] of [[844,390],[667,320],[390,844]]){
  await phone(w,h);
  const modal=await evalJSON(`(()=>{const c=document.getElementById('rmc'),b=document.querySelector('#rmb button'),r=b.getBoundingClientRect();return{scroll:c.scrollHeight>c.clientHeight,button:r.height,bottom:r.bottom,right:r.right,font:parseFloat(getComputedStyle(c).fontSize)}})()`);
  assert(modal.scroll,'Long phone content must scroll independently');
  assert(modal.button>=48&&modal.bottom<=h+2&&modal.right<=w+2,'Phone action must stay readable and within viewport');
  assert(modal.font>=16,'Phone text too small');
 }
 await evaluate("document.getElementById('rmod').hidden=true");
 // Projector entry should skip the avatar and story, and the ending preview is local.
 await phone(844,390);
 await send('Page.navigate',{url:'http://127.0.0.1:'+httpPort+'/free-city/?view=observer'});
 let observerReady=false;
 for(let i=0;i<70;i++){await sleep(100);observerReady=await evaluate("!!document.getElementById('observerEndingLabel')");if(observerReady)break}
 assert(observerReady,'Observer did not initialize');
 assert(await evaluate("document.getElementById('cr').hidden&&!document.getElementById('spec').hidden&&document.getElementById('act').hidden&&document.getElementById('phn').hidden"),'Observer must skip player setup and hide actions');
 await evaluate("document.querySelector('#spec > div:first-child button').click()");
 await sleep(250);
 assert(await evaluate("!document.getElementById('endov').hidden&&!document.getElementById('observerEndingLabel').hidden"),'Local simulated ending should be explicitly labeled');
 await evaluate("document.getElementById('endgo').click()");
 await evaluate("document.querySelector('#spec > div:first-child button').click()");
 await sleep(250);
 assert(await evaluate("document.getElementById('endov').hidden"),'Observer must return to live mode');
 console.log('PASS: actual Chrome mobile portrait '+portraitScene.video.width.toFixed(0)+'px and landscape '+landscape.video.width.toFixed(0)+'px; touch controls and dialogs do not block play.');
}finally{
 try{ws?.close()}catch{}
 proc.kill('SIGKILL');
 await new Promise(ok=>{if(proc.exitCode!==null)return ok();proc.once('exit',ok);setTimeout(ok,1000)});
 await new Promise(ok=>server.close(ok));
 try{rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:150})}catch{}
}
