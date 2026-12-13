/* NORMAL DAY.exe narrative extension for the collaborator's original Free City.
   Local shared state works across tabs on one origin; cross-device multiplayer
   remains conditional on separately configured Firebase in the original game. */
(() => {
'use strict';
const B=window.FreeCityBridge;
if(!B)return;
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ZONES=[
 {id:'cafe',title:'THE VERY NORMAL CAFÉ',icon:'☕',x:7*TILE(),y:8.8*TILE(),welcome:'Good morning. You will order the usual. You always do.',
 clues:[['menu','Read the menu','Forty-seven beverages. Every one is REGULAR COFFEE.'],['clock','Check the clock','8:17. The clock behind the bar says 8:17. Your phone agrees.'],['guest','Watch the customer','He spills his coffee. Two seconds later, the cup is full again.']],
 choices:[['Order the usual','routine','THANK YOU FOR YOUR 834TH FIRST VISIT.'],['Ask for soup','odd','The barista serves coffee in a soup bowl and bows.'],['Ask whether today is yesterday','question','The barista whispers: Please. Not in front of the others.']]},
 {id:'bank',title:'CIVIC BANK',icon:'🏦',x:31*TILE(),y:8.8*TILE(),welcome:'Dear visitor: the scheduled robbery will begin shortly. Please remain calm.',
 clues:[['schedule','Read the timetable','09:00 robbery. 09:03 rescue. 09:04 thank-you speech.'],['teller','Observe the clerk','The robber must take a numbered ticket before making any demands.'],['camera','Watch the camera','It follows everyone except you. Until you look away.']],
 choices:[['Take a numbered ticket','routine','Your ticket reads 000. The display has never changed.'],['Interrupt the robbery','odd','The robber sighs. You are not in my script, he says.'],['Ask why nobody is scared','question','The entire bank goes silent. The clerk looks right at you.']]},
 {id:'park',title:'MANDATORY LEISURE PARK',icon:'🌳',x:33.5*TILE(),y:27.1*TILE(),welcome:'Welcome. Please enjoy your scheduled spontaneous happiness.',
 clues:[['sign','Read the sign','DO NOT FORM A QUEUE. Forty people are waiting underneath.'],['pigeon','Watch the pigeon','The pigeon politely asks you to accept its Terms of Service.'],['bench','Read the bench plaque','RESERVED FOR THE IDEA OF SITTING. Nobody knows what that means.']],
 choices:[['Enjoy the mandatory break','routine','You receive a medal for relaxing correctly.'],['Leave the imaginary queue','odd','You somehow reappear at the back of the same queue.'],['Ask the pigeon what is real','question','Coo, it says. Then: Not much. Keep walking.']]},
 {id:'beach',title:'THE PERFECTLY ORDINARY BEACH',icon:'🏖️',x:34*TILE(),y:37.6*TILE(),welcome:'Please enjoy the scheduled sunset. The sun has agreed to cooperate.',
 clues:[['waves','Watch the sea','Every ninth wave is identical to the first.'],['towel','Examine a beach towel','RESERVED FOR A CITIZEN WHO HAS NOT BEEN CREATED YET.'],['sun','Look at the sky','The sun hesitates. For one second, its shadow appears first.']],
 choices:[['Follow the leisure schedule','routine','A loudspeaker congratulates you on enjoying your free time.'],['Draw a door in the sand','odd','For a moment, the sand looks like it has a handle.'],['Ask when the sun will set','question','A voice replies: We have not written that part yet.']]}
];
function TILE(){return 32}
const CITY_KEY='normal-day-pixel-city-v1',PERS_KEY='normal-day-pixel-personal-v1',BC_KEY='normal-day-pixel-broadcast-v1';
const uid=Math.random().toString(36).slice(2,11);
const cleanCity=()=>({version:1,epoch:0,events:[]});
const safeEvent=e=>e&&typeof e.id==='string'&&e.id.length<100&&typeof e.message==='string'&&e.message.length<220&&Number.isFinite(e.gain)&&e.gain>=0&&e.gain<=20&&Number.isFinite(e.time);
function normalize(v){return v&&v.version===1&&Number.isFinite(v.epoch)&&Array.isArray(v.events)?{version:1,epoch:v.epoch,events:v.events.filter(safeEvent).slice(-30)}:cleanCity()}
function readCity(){try{return normalize(JSON.parse(localStorage.getItem(CITY_KEY)))}catch{return cleanCity()}}
let city=readCity(),channel=null,cloudRef=null,cloudActive=false;
try{channel=new BroadcastChannel(BC_KEY);channel.onmessage=e=>syncCity(e.data)}catch{}
function syncCity(v){if(cloudRef)return;const incoming=normalize(v);if(incoming.epoch<city.epoch)return;if(incoming.epoch>city.epoch){city=incoming;updateHUD();return}const all=new Map(city.events.map(e=>[e.id,e]));incoming.events.forEach(e=>all.set(e.id,e));const ev=[...all.values()].sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id)).slice(-30);if(city.events.map(e=>e.id).join('|')===ev.map(e=>e.id).join('|'))return;city={...city,events:ev};try{localStorage.setItem(CITY_KEY,JSON.stringify(city))}catch{};updateHUD()}
addEventListener('storage',e=>{if(e.key===CITY_KEY)syncCity(readCity())});
function publish(){try{localStorage.setItem(CITY_KEY,JSON.stringify(city))}catch{};try{channel?.postMessage(city)}catch{};updateHUD()}

function connectOnlineIncidents(){
 const online=window.FreeCityOnline;
 if(!online?.ready||cloudRef)return;
 cloudRef=online.eventsRef;
 const query=cloudRef.orderByChild('time').limitToLast(30);
 query.on('value',snap=>{
   const events=[];
   snap.forEach(child=>{
     const v=child.val();
     const e={id:child.key,message:v?.message,gain:v?.gain,time:v?.time};
     if(safeEvent(e))events.push(e);
   });
   city={version:1,epoch:0,events:events.sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id)).slice(-30)};
   cloudActive=true;
   updateHUD();
   if(active==='report')renderReport();
 },err=>{
   console.error('Online incident subscription failed:',err);
   cloudRef=null;cloudActive=false;
   toast('CITY NETWORK ERROR: unable to read shared events. Check Firebase database rules.');
 });
}
addEventListener('freecity:auth-ready',connectOnlineIncidents);

const score=()=>Math.min(100,city.events.reduce((n,e)=>n+e.gain,0));
const level=()=>score()<25?0:score()<55?1:score()<85?2:3;
function freshPerson(){return{clues:[],visits:[],choices:{},asked:0,feedback:''}}
function loadPerson(){try{const s=JSON.parse(sessionStorage.getItem(PERS_KEY));return s&&Array.isArray(s.clues)&&Array.isArray(s.visits)&&s.choices&&typeof s.choices==='object'?s:freshPerson()}catch{return freshPerson()}}
let person=loadPerson();function savePerson(){try{sessionStorage.setItem(PERS_KEY,JSON.stringify(person))}catch{}}
let active=null,near=null,toastTimeout=0,focusBefore=null,lastSeenLevel=level(),frame=0;
const marker=$('#nd-interact'),status=$('#nd-world-status'),reportBtn=$('#nd-report'),modal=$('#nd-dialog'),box=$('#nd-content'),toastEl=$('#nd-toast');
const lines=['ALL SYSTEMS NORMAL','NORMAL ENOUGH','NOTHING IS WRONG','PLEASE STOP NOTICING'];
const broadcasts=[
 'Municipal update: everything is proceeding as usual.',
 'Municipal notice: pigeons are now eligible for office employment.',
 'PLEASE REMAIN CALM. The city has never made a mistake.',
 'OFFICIAL ANNOUNCEMENT: NOTHING HAS CHANGED. YOU SAW NOTHING.'
];
function toast(s){toastEl.textContent=s;toastEl.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>toastEl.classList.remove('show'),4300)}
function updateHUD(){
 if(window.RealCityWorld?.enabled){
   // Retain Firebase incident subscriptions but hide the old map's score/quests.
   marker.style.display='none';status.style.display='none';reportBtn.style.display='none';return;
 }
 const t=level(),s=score();if(!B.snapshot().ready){marker.style.display='none';status.style.display='none';reportBtn.style.display='none';return}
 status.style.display='block';status.innerHTML='<b>● MUNICIPAL NOTICE</b> · '+esc(lines[t]);
 // Internal city incidents still synchronize, but the player sees no progress or awakening score.
 reportBtn.style.display='none';
 document.body.classList.toggle('nd-strange',t>0);document.body.classList.toggle('nd-very-strange',t>=2);
 if(t>lastSeenLevel){toast(broadcasts[t]);lastSeenLevel=t} else lastSeenLevel=t;
}
function addEvent(zone,kind,message){
 const gain=kind==='question'?15:10;
 const display=zone.title+': '+message;
 if(cloudRef&&window.FreeCityOnline?.uid){
   cloudRef.push().set({uid:window.FreeCityOnline.uid,zone:zone.id,kind,message:display,gain,time:firebase.database.ServerValue.TIMESTAMP}).catch(e=>{
     console.error('Cannot publish public incident:',e);
     toast('CITY NETWORK ERROR: cannot publish this incident. Check Firebase rules.');
   });
   return;
 }
 const current=readCity();if(current.epoch>city.epoch)city=current;
 else if(current.epoch===city.epoch){const m=new Map(city.events.map(e=>[e.id,e]));current.events.forEach(e=>m.set(e.id,e));city.events=[...m.values()].sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id)).slice(-30)}
 city.events.push({id:uid+'-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),message:zone.title+': '+message,gain,time:Date.now()});city.events=city.events.slice(-30);publish();}
function openZone(id){const zone=ZONES.find(z=>z.id===id);if(!zone)return;active=id;person.feedback='';savePerson();focusBefore=document.activeElement;B.pause(true);modal.hidden=false;
 if(!person.visits.includes(id)){person.visits.push(id);savePerson()}updateHUD();renderModal();setTimeout(()=>modal.querySelector('.nd-close')?.focus(),0);}
function close(){active=null;modal.hidden=true;B.pause(false);updateHUD();if(focusBefore&&focusBefore.isConnected)focusBefore.focus()}
function renderModal(){const z=ZONES.find(x=>x.id===active);if(active==='report')return renderReport();if(!z)return;
 const done=Boolean(person.choices[z.id]);const f=person.feedback||z.welcome;
 box.innerHTML='<div class="nd-head"><div><p class="nd-kicker">MUNICIPAL DIRECTORY / '+esc(z.id.toUpperCase())+'</p><h2>'+z.icon+' '+esc(z.title)+'</h2></div><button type="button" class="nd-close" data-story="close" aria-label="Close dialogue">×</button></div>'+
 '<p class="nd-intro">'+esc(z.welcome)+'</p><div class="nd-panel" aria-live="polite"><p>'+esc(f)+'</p></div>'+
 '<div class="nd-subtitle">LOOK CLOSER</div><div class="nd-actions">'+z.clues.map(c=>'<button class="nd-btn" type="button" data-story="inspect" data-id="'+esc(c[0])+'">'+(person.clues.includes(z.id+'/'+c[0])?'✓ ':'＋ ')+esc(c[1])+'</button>').join('')+'</div>'+
 '<div class="nd-subtitle">WHAT DO YOU DO?</div><div class="nd-actions">'+z.choices.map((c,i)=>'<button type="button" class="nd-btn '+(i===2?'primary':'')+'" data-story="choose" data-id="'+i+'" '+(done?'disabled':'')+'>'+esc(c[0])+'</button>').join('')+'</div>'+
 '<div class="nd-subtitle">EXPLORE IN PERSON</div><div class="nd-actions"><button class="nd-btn primary" type="button" data-story="enter-life">STEP INSIDE THIS PLACE ↗</button></div>'+
 '<div class="nd-foot"><span>'+(done?'DECISION RECORDED. YOU MAY STILL INVESTIGATE.':'ONE OFFICIAL DECISION PER LOCATION.')+'</span></div>';
}
function renderReport(){const s=score(),q=person.asked,unusual=Object.values(person.choices).filter(x=>x!=='routine').length;
 const type=q>=2&&unusual>=2?'THE UNWRITTEN CHOICE':unusual>=2||s>=55?'SYSTEM ERROR: NOTHING HAPPENED':'A PERFECTLY NORMAL DAY';
 const story=type==='THE UNWRITTEN CHOICE'?'The city prepared a script for you. You read it. Then you asked for a blank page. Nobody knew what to print.':type.startsWith('SYSTEM')?'The streetlights blink. For one second, every citizen stops walking. The next municipal report reads: NO ANOMALIES DETECTED.':'Congratulations. You behaved exactly as expected. Tomorrow is Monday again. The coffee is already ready.';
 box.innerHTML='<div class="nd-head"><div><p class="nd-kicker">MUNICIPAL HAPPINESS DEPARTMENT / END-OF-DAY REPORT</p><h2>'+esc(type)+'</h2></div><button type="button" class="nd-close" data-story="close" aria-label="Close report">×</button></div>'+
 '<p class="nd-intro">'+esc(story)+'</p><div class="nd-panel"><strong>PERSONAL REPORT</strong><p>Locations visited: '+person.visits.length+'/4 · Questions asked: '+q+' · Unusual choices: '+unusual+'</p><strong>SHARED CITY</strong><div class="nd-meter"><span style="width:'+s+'%"></span></div><p>'+city.events.length+' recorded incidents · '+s+'% instability</p><p>'+esc(broadcasts[level()])+'</p></div>'+
 '<div class="nd-subtitle">LATEST PUBLIC INCIDENTS</div><ul class="nd-log">'+(city.events.length?city.events.slice(-5).reverse().map(e=>'<li>'+esc(e.message)+'</li>').join(''):'<li>No incidents. The city is delighted.</li>')+'</ul>'+
 '<p class="nd-intro"><strong>Was that really your choice?</strong> If everyone follows a script, who decides what is normal?</p>'+
 '<div class="nd-actions"><button class="nd-btn primary" data-story="close">RETURN TO THE CITY</button><button class="nd-btn" data-story="restart">START ANOTHER DAY</button>'+(cloudRef?'':'<button class="nd-btn" data-story="reset-city">RESET CITY LAB</button>')+'</div>'+
 '<div class="nd-foot"><span>'+(cloudRef?'ONLINE CITY: incidents are shared across devices in this room.':'LOCAL DEMO: incident sync works between tabs on this browser.')+'</span></div>';
}
modal.addEventListener('click',e=>{if(e.target===modal){close();return}const b=e.target.closest('[data-story]');if(!b)return;const action=b.dataset.story,id=b.dataset.id;
 if(action==='close'){close();return}
 if(action==='restart'){person=freshPerson();savePerson();close();return}
 if(action==='enter-life'){const zone=active;close();window.FreeCityLife?.openAt(zone);return}
 if(action==='reset-city'){if(cloudRef){toast('Online city incidents cannot be reset from a player browser.');return}if(!confirm('Clear shared incidents for all tabs in this browser?'))return;city={version:1,epoch:Math.max(Date.now(),city.epoch+1),events:[]};publish();renderModal();return}
 const z=ZONES.find(v=>v.id===active);if(!z)return;
 if(action==='inspect'){const c=z.clues.find(v=>v[0]===id);if(!c)return;if(!person.clues.includes(z.id+'/'+c[0]))person.clues.push(z.id+'/'+c[0]);person.feedback=c[2];savePerson();renderModal()}
 if(action==='choose'){if(person.choices[z.id])return;const c=z.choices[Number(id)];if(!c)return;person.choices[z.id]=c[1];if(c[1]==='question')person.asked++;person.feedback=c[2];savePerson();if(c[1]!=='routine')addEvent(z,c[1],c[2]);renderModal()}
});
marker.addEventListener('click',()=>{if(near&&!active)openZone(near.id)});
reportBtn.addEventListener('click',()=>{if(person.visits.length<2)return;active='report';focusBefore=document.activeElement;B.pause(true);modal.hidden=false;renderModal();setTimeout(()=>modal.querySelector('.nd-close')?.focus(),0)});
addEventListener('keydown',e=>{if(window.RealCityWorld?.enabled)return;if(e.key==='Escape'&&active){e.preventDefault();close()}else if(e.code==='KeyE'&&!active&&near&&B.snapshot().ready){e.preventDefault();openZone(near.id)}});
window.NormalDayStory={draw(ctx,t){if(window.RealCityWorld?.enabled||!B.snapshot().ready)return;for(const z of ZONES){const r=9+Math.sin(t*3)*2;ctx.save();ctx.translate(z.x,z.y-28);ctx.fillStyle='rgba(255,255,255,.8)';ctx.strokeStyle='#1d2433';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r+6,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#f1c45e';ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r,0);ctx.lineTo(0,r);ctx.lineTo(-r,0);ctx.closePath();ctx.fill();ctx.restore()}}};
function tick(){
 if(window.RealCityWorld?.enabled){
  marker.style.display='none';status.style.display='none';reportBtn.style.display='none';
  if(++frame%40===0)updateHUD();
  requestAnimationFrame(tick);return;
 }
 if(!active){const p=B.snapshot();let closest=null,dist=Infinity;if(p.ready){for(const z of ZONES){const d=Math.hypot(p.x-z.x,p.y-z.y);if(d<112&&d<dist){closest=z;dist=d}}}near=closest;marker.style.display=near?'block':'none';if(near)marker.textContent='✦ INTERACT · '+near.title+' [E]';}
 if(++frame%12===0)updateHUD();requestAnimationFrame(tick)}
connectOnlineIncidents();updateHUD();tick();
})();