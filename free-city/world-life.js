/* REAL CITY — one physical world built inside the existing pixel city.
 * No iframe, mode switch, separate 2D game or new backend.
 * All scenes are locations on the actual shared map; clicking an object
 * opens only a close-up of that object, then returns to exactly the same place.
 */
(() => {
'use strict';
const B=window.FreeCityBridge;
if(!B||!B.rooms||!B.snapshot)return;
const KEY='realcity-single-world-v1';
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const times={dorm:'07:30',breakfast:'08:30',classroom:'09:00',market:'12:30',work:'13:00',evening:'19:00'};
const zones={
 dorm:['Residence','07:30'],breakfast:['Breakfast shop','08:30'],classroom:['University classroom','09:00'],
 market:['Convenience store','12:30'],work:['Food-service shift','13:00'],evening:['Residence','19:00'],
 other:['The Other Side',''],campus:['University lawn',''],rest:['A place to rest','']
};
const initial=()=>({day:1,time:'07:30',flags:{},bag:{},personalNote:'',customFood:'',visited:[],on:'dorm',lastRoom:1});
let state=initial();
try{
 const s=JSON.parse(localStorage.getItem(KEY));
 if(s&&Number.isInteger(s.day)&&s.day>=1&&s.day<10000&&s.flags&&typeof s.flags==='object'&&s.bag&&typeof s.bag==='object'){
  state={...initial(),...s,flags:{...s.flags},bag:{...s.bag},visited:Array.isArray(s.visited)?s.visited.slice(0,20):[]};
 }
}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){console.warn('Could not save this REAL CITY day:',e)}};
let modal=null,body=null,hud=null,inspect=null,selected=null,near=null,focusBefore=null;
let activeRoom=-999,activityTime=performance.now(),lastNPCMark=0;
let scratchCount=0,tearCount=0,badgeCount=0;
const roomList=B.rooms();
const byType=t=>roomList.find(r=>r.type===t);
const observation=roomList.find(r=>r.void);
const at=(room,x,y)=>({x:(room.x0+x)*32,y:(room.y0+y)*32});
const objs=[];
function outdoorObj(key,x,y,kind,area,title){objs.push({key,room:-1,x:x*32,y:y*32,kind,area,title})}
function obj(key,room,x,y,kind,area,title){
 if(!room)return;
 const p=at(room,x,y);objs.push({key,room:room.i,...p,kind,area,title});
}
const dorm=byType('apt'),cafe=byType('cafe'),classroom=byType('gym'),market=byType('mart'),work=byType('gasshop');
obj('alarm',dorm,4.8,3.35,'clock','dorm','Alarm clock');
obj('calendar',dorm,7.2,3.0,'paper','dorm','MY LIFE calendar');
obj('wardrobe',dorm,8.0,4.65,'wardrobe','dorm','Wardrobe');
obj('poster',dorm,4.6,2.8,'paper','dorm','Wall poster');
obj('yearbook',dorm,2.5,4.5,'book','dorm','Yearbook');
obj('computer',dorm,6.4,4.7,'screen','evening','Computer');
obj('bed',dorm,2.5,5.3,'bed','evening','Bed');
obj('vendor',cafe,4.2,4.2,'person','breakfast','Breakfast-shop owner');
obj('menu',cafe,7.7,3.45,'paper','breakfast','Menu');
obj('eraser',cafe,6.6,5.55,'tiny','breakfast','Small eraser');
obj('receipt',cafe,4.9,5.25,'paper','breakfast','Order slip');
obj('cornerDiner',cafe,9.9,5.7,'person','breakfast','A customer');
obj('teacher',classroom,5.5,2.85,'person','classroom','Professor');
obj('student',classroom,2.8,4.55,'person','classroom','Student');
obj('textbook',classroom,5.4,6.2,'book','classroom','Textbook');
obj('door',classroom,8.1,6.2,'door','classroom','Classroom door');
obj('drink',market,2.5,4.05,'drink','market','Bottled tea');
obj('appliance',market,8.25,4.45,'screen','market','Countertop appliance');
obj('cashier',market,8.2,2.85,'person','market','Cashier');
obj('seat',market,5.9,6.5,'bed','market','Seating area');
obj('manager',work,5.2,2.65,'person','work','Manager');
obj('orders',work,2.7,3.5,'screen','work','Order screen');
obj('badge',work,4.5,5.65,'paper','work','Employee badge');
obj('sink',work,5.95,4.3,'screen','work','Kitchen sink');
obj('coworker',work,2.8,5.7,'person','work','Coworker');
if(observation){
 obj('monitors',observation,2.5,3.0,'screen','other','Security monitors');
 obj('residents',observation,3.5,4.6,'person','other','Other residents');
 obj('slogan',observation,1.8,2.55,'paper','other','Handwritten notice');
}
outdoorObj('pigeon',30.3,26.2,'person','campus','Pigeon');
outdoorObj('bench',36.5,26.2,'bed','campus','Park bench');
outdoorObj('shore',33.5,38.6,'paper','rest','Seaside notice');
const messages={
 poster:'BE YOURSELF. Beneath the slogan is a standard life-flow diagram. Every path is identical.',
 yearbook:'The inscription says UNLIMITED FUTURES. Every graduate wrote the same career below their portrait.',
 wardrobe:'Twelve hangers. Twelve outfits. Exactly the same shirt, right down to the faded cuff.',
 menu:'A HUNDRED CHOICES FOR A UNIQUE YOU. A closer look reveals that every customer is served the same meal.',
 teacher:'The most important part of college is independent thought. Please memorise the correct answer. Everyone should dream individually, so long as those dreams fit our curriculum.',
 student:'A student at the back quietly separates one page from a textbook. A moment later, the chair is empty. The lecture continues.',
 door:'The sign says FREEDOM TO LEAVE. The handle moves a little, but the door remains shut.',
 cashier:'Have a wonderful afternoon! Your lunch has been removed from the schedule to protect your punctuality.',
 seat:'PLEASE ENJOY A QUIET BREAK. The chairs have been stacked away for your convenience.',
 manager:'We are a family. Today is an especially important day. We all need to give a little more, as we do every day.',
 orders:'Order 0184. Complete. Order 0184. Complete. Order 0184. Complete. The screen continues to refresh.',
 coworker:'A colleague rinses a name badge beneath the sink. The lettering fades; they leave without being noticed.',
 cornerDiner:'A diner in the corner erases a preprinted order. The owner prepares something different without comment.',
 pigeon:'A pigeon takes a few steps without following any of the carefully painted pedestrian lines. It does not seem concerned.',
 bench:'Nobody assigned a time for sitting here. Nothing happens when you stop for a while.',
 shore:'The shore is not on the official route. The sea has not been given a productivity target.'
};
const eventDefs={
 breakfast:{zone:'cafe',kind:'odd',gain:10,message:'One breakfast order differed from all the others.'},
 classroom:{zone:'park',kind:'question',gain:15,message:'An unassigned student left the lecture.'},
 market:{zone:'bank',kind:'odd',gain:10,message:'A convenience-store appliance briefly opened into an impossible room.'},
 work:{zone:'park',kind:'question',gain:15,message:'A staff badge became blank while the shift continued.'}
};
const pending=[];
function eventOnce(flag){
 if(state.flags[flag])return;
 state.flags[flag]=true;save();
 const e=eventDefs[flag];
 if(!e)return;
 pending.push({...e,uid:null});
 flushEvents();
}
function flushEvents(){
 const auth=window.FreeCityOnline;
 if(!auth?.ready||!auth?.uid||!auth?.eventsRef||!window.firebase)return;
 while(pending.length){
  const e=pending.shift();delete e.uid;
  auth.eventsRef.push().set({...e,uid:auth.uid,time:firebase.database.ServerValue.TIMESTAMP})
   .catch(err=>console.warn('REAL CITY shared incident:',err));
 }
}
function time(t){state.time=t;save();renderHUD()}
function visit(area){
 if(!zones[area])return;
 if(!state.visited.includes(area)){state.visited.push(area);save()}
 const point=zones[area][1];
 if(point&&state.on!==area){
  state.on=area;time(point);
 }
}
function sceneOf(room,snapshot){
 if(room<0)return 'campus';
 if(observation&&room===observation.i)return 'other';
 if(dorm&&room===dorm.i)return state.visited.includes('work')?'evening':'dorm';
 const r=roomList.find(x=>x.i===room);
 return ({cafe:'breakfast',gym:'classroom',mart:'market',gasshop:'work'})[r?.type]||'campus';
}
function renderHUD(){
 if(!hud)return;
 const area=state.on||'dorm',label=zones[area]?.[0]||'REAL CITY';
 hud.innerHTML='<strong>REAL CITY · DAY '+state.day+' · '+esc(state.time)+'</strong><small>'+esc(label)+' · YOUR LIFE, YOUR CHOICE</small>';
}
function create(){
 hud=document.createElement('div');hud.id='worldLifeHUD';hud.hidden=true;document.body.appendChild(hud);
 inspect=document.createElement('button');inspect.type='button';inspect.id='worldLifeInspect';inspect.hidden=true;inspect.textContent='EXAMINE  [E]';document.body.appendChild(inspect);
 modal=document.createElement('section');modal.id='worldLifePanel';modal.hidden=true;modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Inspect a nearby object');
 modal.innerHTML='<div class="wl-card"><div class="wl-top"><div><div class="wl-tag" id="wl-tag">REAL CITY</div><h2 id="wl-title">A perfectly ordinary object</h2></div><button type="button" id="wl-close" class="wl-close" aria-label="Close inspection">×</button></div><div class="wl-body" id="wl-body"></div></div>';
 document.body.appendChild(modal);body=$('#wl-body');
 $('#wl-close').addEventListener('click',close);
 modal.addEventListener('pointerdown',e=>{if(e.target===modal)close()});
 modal.addEventListener('click',handleClick);
 inspect.addEventListener('click',()=>near&&open(near));
 $('#lifeOpen')?.addEventListener('click',()=>openPhone());
 // A click on the physical drawing opens only its close-up; no second scene engine.
 const canvas=$('#cv');
 canvas?.addEventListener('pointerdown',e=>{
  if(!modal.hidden||!B.snapshot().ready)return;
  const snapshot=B.snapshot(),p=B.pointFromScreen?.(e);
  if(!p)return;
  let found=null,d=Infinity;
  for(const o of objs){if(o.room!==snapshot.room)continue;const z=Math.hypot(o.x-p.x,o.y-p.y),dist=Math.hypot(snapshot.x-o.x,snapshot.y-o.y);
   if(z<24&&dist<82&&z<d){d=z;found=o}}
  if(found){e.preventDefault();e.stopImmediatePropagation();open(found)}
 },true);
 addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!modal.hidden){e.preventDefault();close();return}
  if((e.code==='KeyE'||e.code==='Space')&&modal.hidden&&near&&B.snapshot().ready){
    e.preventDefault();e.stopImmediatePropagation();open(near)
  }
 },true);
 window.addEventListener('freecity:auth-ready',flushEvents);
}
function nearest(snapshot){
 let best=null,d=64;
 for(const o of objs){
  if(o.room!==snapshot.room)continue;
  const dist=Math.hypot(snapshot.x-o.x,snapshot.y-o.y);
  if(dist<d){best=o;d=dist}
 }
 return best;
}
function open(o){
 if(!modal.hidden)return;
 selected=o;focusBefore=document.activeElement;
 B.pause(true);modal.hidden=false;inspect.hidden=true;
 $('#wl-tag').textContent='DAY '+state.day+' · '+(zones[o.area]?.[0]||'REAL CITY').toUpperCase();
 $('#wl-title').textContent=o.title;
 render(o);
 $('#wl-close').focus({preventScroll:true});
}
function close(){
 if(modal.hidden)return;
 modal.hidden=true;selected=null;
 B.pause(false);
 focusBefore?.focus?.({preventScroll:true});
}
const p=t=>'<p>'+esc(t)+'</p>';
const btn=(label,action,extra='')=>'<button class="wl-btn" type="button" data-act="'+action+'" '+extra+'>'+esc(label)+'</button>';
const bar=t=>'<div class="wl-copy">'+esc(t)+'</div>';
const actions=t=>'<div class="wl-actions">'+t+'</div>';
function content(s){body.innerHTML=s}
function render(o){
 const k=o.key;
 if(messages[k]){
  content(p(messages[k])+actions(btn('Speak again / Look closer','repeat')));
  return;
 }
 switch(k){
 case'alarm':content(p('07:30. The alarm sounds exactly as it did yesterday. The melody can be changed. The time cannot.')
    +actions(btn('Turn off alarm','alarm')));break;
 case'calendar':openPhone();break;
 case'receipt':showReceipt();break;
 case'eraser':
  state.bag.eraser=true;save();content(p('A small eraser has been left beside the order slips.')+bar('It fits in your pocket.'));break;
 case'vendor':
  content(p('Good morning! The usual egg pancake and black tea?')
    +actions(btn('Yes.','usual')+btn('Egg pancake and black tea, please.','usual')));
  break;
 case'textbook':showBook();break;
 case'drink':
  state.bag.drink=true;save();content(p('A bottle of honey-apple citrus Earl Grey tea. The printed date is tomorrow.')+bar('You carry the bottle with you.'));break;
 case'appliance':showAppliance();break;
 case'badge':showBadge();break;
 case'sink':showSink();break;
 case'bed':
  content(p('The bed has been neatly made for you. The schedule ends at 23:30. Tomorrow appears ready already.')
     +actions(btn('Sleep','sleep')+btn('Stay awake','stay')));
  break;
 case'computer':showComputer();break;
 case'monitors':showMonitors();break;
 case'residents':showResidents();break;
 case'slogan':content(bar('THOSE WHO ARE FREE SHOULD NEVER GO BACK.')+p('Someone has written below it: "Who decided that?"'));break;
 default:content(p('There is more here than the official description suggests.'));break;
 }
}
function openPhone(){
 if(!modal.hidden&&selected?.key!=='calendar'){close()}
 selected={key:'calendar',title:'MY LIFE',area:'dorm'};
 focusBefore=document.activeElement;
 B.pause(true);modal.hidden=false;
 $('#wl-tag').textContent='CREATED BY SYSTEM';
 $('#wl-title').textContent='MY LIFE — Today';
 const list=[['07:30','Wake up'],['08:30','Breakfast'],['09:00–12:00','Required university class'],['12:30','Lunch'],['13:00–17:00','Work'],['18:00','Return to residence'],['19:00–23:30','Free time: REAL CITY']];
 content('<div class="wl-scene">'+list.map(row=>row.join('   ')).join('\n')+'</div>'
   +bar('We have automatically planned the best possible life for you.')
   +(state.personalNote?p('Your proposed activity: '+state.personalNote):'')
   +'<label class="wl-mini" for="wl-new-plan">ADD YOUR OWN ACTIVITY</label>'
   +'<input id="wl-new-plan" type="text" maxlength="65" placeholder="A thought, a walk, a moment ...">'
   +actions(btn('Add to calendar','addPlan')+btn('Close calendar','close')));
}
function showReceipt(){
 if(!state.flags.ordered){
  content(p('Your order slip has been printed. The time on the receipt is earlier than your arrival.')
    +'<div class="wl-scene">ORDER #0001\nEGG PANCAKE + BLACK TEA\n08:21 — PREPARED IN ADVANCE</div>'
    +actions(btn('Hand this to the owner','usual')+(state.bag.eraser?btn('Look at the order slip','scratchOrder'):'')));
 }else if(state.flags.breakfast){
  content(bar('The owner looks surprised for a moment.')+p('Oh, something different today? All right. Let me see what I have.')
    +p('Eggs come from the farm; flour from wheat; tea from someone who picked its leaves. Even this breakfast took many hands to prepare.')
    +p('You can still choose an egg pancake and black tea, if that is what you want.'));
 }else{
  content(p('A completed order slip is waiting for your signature.')+actions(state.bag.eraser?btn('Examine the ink','scratchOrder'):btn('Leave it there','close')));
 }
}
function showBook(){
 content(p('HOW TO BECOME A BETTER VERSION OF YOURSELF.')+bar('Chapter 1: Correct Direction\nChapter 2: Correct Choices\nChapter 3: Independent Thinking\nChapter 4: Unique Identity\nChapter 5: Standard Answers')
  +p('The last page reads: PLEASE DO NOT MODIFY THIS BOOK.')
  +'<div class="wl-scratch" id="wl-paper" tabindex="0" aria-label="Textbook page, drag its corner"><span class="wl-clue">Every page tells the same story.<br>Every answer is correct.</span></div>'
  +(state.flags.classroom?p('Several pages are already missing. There is no obvious explanation.'):''));setupTear();
}
function showAppliance(){
 if(state.flags.market){
  content(bar('The little appliance stands open. Behind it, the space seems wider than the room can contain.')
  +actions(btn('Step through','goOther')+btn('Close the door','close')));
  return;
 }
 content(p('An ordinary-looking appliance. The glass is darker than it ought to be.')+
   '<div class="wl-flex"><div id="wl-drink" class="wl-drink" draggable="'+(state.bag.drink?'true':'false')+'">'+(state.bag.drink?'🧃':'?')+'</div>'
   +'<div id="wl-portal-target" class="wl-target" tabindex="0">▣<span class="wl-mini">A little too deep.</span></div></div>'+
   (state.bag.drink?p('The bottle feels warmer as you move it nearby.'):p('Something appears to be missing from this interaction.')));
 setupDrag();
}
function showBadge(){
 content(p('REAL CITY FOOD SERVICE\nDINING WORKER · RC-0830\nSTATUS: ON DUTY')
   +bar('YOUR IDENTITY IS YOUR MISSION.')
   +(state.flags.work?p('Only the outline of a name remains.'):actions(btn('Keep the badge','close'))));
}
function showSink(){
 if(state.flags.work){content(bar('The tap runs. A blank badge rests beside it.')+actions(btn('Walk away','goOther')+btn('Return to work','close')));return}
 content(p('A steady stream of water. Beside the sink, another employee has left a nameless badge.')
  +'<div class="wl-flex"><div id="wl-badge" class="wl-drink" draggable="true" style="font-size:16px">RC-0830</div><div id="wl-sink-target" class="wl-target">≈ ≈ ≈</div></div>'
  +p('What does a person become when the job title disappears?'));
 setupDrag();
}
function showComputer(){
 content(p('The screen is already awake. One application is installed.')
   +'<div class="wl-recursive">REAL CITY · YOUR LIFE. YOUR CHOICE.<div>07:30 — Wake up<div>REAL CITY<div>07:30 — Wake up ...</div></div></div></div>'
   +p('Inside the game, someone is just waking up in a room very much like this one.')
   +actions(btn('Close the game','close')+btn('Go to sleep','sleep')));
}
function showMonitors(){
 const list=['Residence — the same alarm rings','Breakfast — familiar orders','University — identical notes','Lunch — nobody sits down','Food service — orders never end','A room — another game begins'];
 content('<div class="wl-hidden-space"><strong>THE OTHER SIDE</strong><p>No assigned purpose. No schedule.</p></div>'
   +'<div class="wl-scan">'+list.map((s,i)=>btn(s,'monitor','data-id="'+i+'"')).join('')+'</div>'
   +p('The images show simulated residents repeating their routines, not real players or their screens.'));
}
function showResidents(){
 const list=['I thought reaching this place would be the end. There is no next task.',
 'Do you think the people outside always feel trapped?',
 'I still go to class. Now I know I can leave.',
 'Sometimes I miss knowing what I am supposed to do.',
 'We spend our days watching everyone else. Is that another routine?',
 'If you really can choose, what would you do now?'];
 content('<div class="wl-hidden-space">'+list.map((s,i)=>'<p><strong>Resident '+String.fromCharCode(65+i)+':</strong> '+esc(s)+'</p>').join('')+'</div>'
 +actions(btn('Stay and listen','close')+btn('Return to the city','leaveOther')));
}
function scratchMarkup(label){
 return '<div class="wl-scratch" id="wl-rub"><span class="wl-clue">'+esc(label)+'</span><canvas id="wl-rub-canvas" width="460" height="150" aria-label="Surface to rub with the pointer or finger"></canvas></div>';
}
function setupScratch(done){
 const canvas=$('#wl-rub-canvas');if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;
 ctx.fillStyle='#e2d8c3';ctx.fillRect(0,0,460,150);ctx.fillStyle='#38443f';ctx.font='bold 17px monospace';ctx.textAlign='center';ctx.fillText('PREPRINTED · PROPERTY OF THE SYSTEM',230,76);
 ctx.globalCompositeOperation='destination-out';let active=false,count=0;
 const stroke=e=>{if(!active)return;const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*460/b.width,y=(e.clientY-b.top)*150/b.height;ctx.beginPath();ctx.arc(x,y,23,0,Math.PI*2);ctx.fill();count++;if(count>14){active=false;done()}}
 canvas.addEventListener('pointerdown',e=>{active=true;canvas.setPointerCapture?.(e.pointerId);stroke(e);e.preventDefault()});
 canvas.addEventListener('pointermove',e=>{if(active){stroke(e);e.preventDefault()}});
 canvas.addEventListener('pointerup',()=>active=false);canvas.addEventListener('pointercancel',()=>active=false);
}
function scratchOrder(){
 if(!state.bag.eraser)return;
 content(p('The slip is covered in permanent-looking ink. The eraser still feels new.')
   +scratchMarkup('EGG PANCAKE + BLACK TEA'));
 setupScratch(()=>{
  content(p('The writing has disappeared. For the first time, there is an empty space.')
    +'<label class="wl-mini" for="wl-food">What would you like to eat?</label>'
    +'<input id="wl-food" type="text" maxlength="60" placeholder="Anything, including the usual">'
    +actions(btn('Place the order','chooseFood')));
 });
}
function setupTear(){
 const el=$('#wl-paper');if(!el)return;
 let x=0,y=0,down=false;
 el.addEventListener('pointerdown',e=>{down=true;x=e.clientX;y=e.clientY;el.setPointerCapture?.(e.pointerId);e.preventDefault()});
 el.addEventListener('pointerup',e=>{
  if(!down)return;down=false;
  if(Math.hypot(e.clientX-x,e.clientY-y)>38)tearCount++;
  if(tearCount>=3){eventOnce('classroom');content(p('The sound of the professor fades. The empty desk remains as the room loses focus.')+actions(btn('Look around','goOther')+btn('Stay in class','close')))}
  else if(tearCount>0){el.style.transform='skewX('+tearCount*3+'deg)';el.querySelector('.wl-clue').textContent='A page separates from the binding.'}
 });
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){tearCount=3;eventOnce('classroom');content(bar('A page slips loose. A nearby chair is suddenly empty.')+actions(btn('Look around','goOther')))}});
}
function setupDrag(){
 const src=$('#wl-drink')||$('#wl-badge'),dst=$('#wl-portal-target')||$('#wl-sink-target');if(!src||!dst)return;
 let start=null,grabbed=false;
 const complete=()=>{
  if(src.id==='wl-drink'){eventOnce('market');content(bar('The appliance has stopped behaving like an ordinary object. The room beyond has no visible back wall.')+actions(btn('Step inside','goOther')+btn('Close it','close')))}
  else{content(p('The water runs across the letters. Their edges begin to dissolve.')+scratchMarkup('DINING WORKER · RC-0830'));setupScratch(()=>{
   eventOnce('work');content(bar('The badge is blank now. Orders keep arriving, but none have your name.')+actions(btn('Go elsewhere','goOther')+btn('Stay at work','close')));
  })}
 };
 src.addEventListener('dragstart',e=>e.dataTransfer?.setData('text/plain',src.id));
 dst.addEventListener('dragover',e=>e.preventDefault());
 dst.addEventListener('drop',e=>{e.preventDefault();complete()});
 src.addEventListener('pointerdown',e=>{grabbed=true;start=[e.clientX,e.clientY];src.setPointerCapture?.(e.pointerId)});
 src.addEventListener('pointerup',e=>{
  if(!grabbed)return;grabbed=false;
  const b=dst.getBoundingClientRect();
  if(e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)complete();
 });
 dst.addEventListener('keydown',e=>{if(e.key==='Enter'&&document.activeElement===dst)complete()});
}
function handleClick(e){
 const b=e.target.closest('[data-act]');if(!b)return;
 const a=b.dataset.act;
 if(a==='close'){close();return}
 if(a==='repeat'){render(selected);return}
 if(a==='alarm'){content(bar('07:30. The alarm falls silent. No other time was available to select.'));return}
 if(a==='usual'){state.flags.ordered=true;save();content(p('Of course! I knew this was your favourite.')+bar('A completed order slip now waits at the counter.')+actions(btn('Look at the order slip','receipt')));return}
 if(a==='receipt'){render({...selected,key:'receipt'});return}
 if(a==='scratchOrder'){scratchOrder();return}
 if(a==='chooseFood'){
  const input=$('#wl-food');const food=String(input?.value||'egg pancake and black tea').trim().slice(0,60)||'egg pancake and black tea';
  state.customFood=food;eventOnce('breakfast');
  content(p('The shop owner pauses.')+bar('Oh? Something different today? All right, let me see.')
   +p('Your order: '+food+'. The ingredients do not appear from nowhere. Farms, fields, trucks and workers made this possible.'));
  return;
 }
 if(a==='addPlan'){
  const v=String($('#wl-new-plan')?.value||'').trim().slice(0,65);if(!v)return;
  state.personalNote=v;save();
  content(p('Cannot identify a measurable completion standard for: '+v+'. Would you like assistance?')
   +bar('A blank space remains in the calendar despite the system message.')
   +actions(btn('Close calendar','close')));
  return;
 }
 if(a==='monitor'){const items=['They wake at exactly 07:30.','Every meal is the usual.','Everyone writes the same sentence.','The lunch break is omitted.','The counter never reaches zero.','Each player opens another REAL CITY.'];content(bar(items[Number(b.dataset.id)]||'The picture repeats.')+actions(btn('See the monitors again','monitors')));return}
 if(a==='monitors'){showMonitors();return}
 if(a==='goOther'){close();if(observation){B.teleportTo(observation.i);state.on='other';save();renderHUD()}return}
 if(a==='leaveOther'){close();B.teleportTo(-1);state.on='campus';save();renderHUD();return}
 if(a==='sleep'){
  close();state.day+=1;state.on='dorm';state.time='07:30';state.visited=[];save();renderHUD();
  if(dorm)B.teleportTo(dorm.i);return;
 }
 if(a==='stay'){content(p('For once, nothing happens when you do nothing.'));return}
}
function draw(ctx,t){
 const snapshot=B.snapshot();if(!snapshot.ready)return;
 for(const o of objs){
  if(o.room!==snapshot.room)continue;
  const x=Math.round(o.x),y=Math.round(o.y);
  ctx.save();ctx.imageSmoothingEnabled=false;
  // Objects are rendered in the same palette as the room. No glowing, labels or reveal colors.
  const c={clock:'#d2ad78',paper:'#ede7d1',wardrobe:'#866d59',book:'#567b94',screen:'#4b6970',bed:'#c2a496',person:'#cba181',tiny:'#c7a7a1',door:'#827b68',drink:'#9db9a1'}[o.kind]||'#998b76';
  ctx.fillStyle='rgba(25,33,36,.22)';ctx.fillRect(x-9,y+5,19,4);ctx.fillStyle=c;
  if(o.kind==='person'){ctx.fillRect(x-4,y-11,9,9);ctx.fillRect(x-7,y-1,15,10)}
  else if(o.kind==='tiny'){ctx.fillRect(x-4,y-2,9,5)}
  else if(o.kind==='paper'){ctx.fillRect(x-8,y-10,16,17);ctx.fillStyle='#9a9c91';ctx.fillRect(x-5,y-7,10,1);ctx.fillRect(x-5,y-3,8,1)}
  else if(o.kind==='screen'){ctx.fillRect(x-10,y-12,20,16);ctx.fillStyle='#8caaa5';ctx.fillRect(x-7,y-9,14,10);ctx.fillStyle=c;ctx.fillRect(x-4,y+4,8,4)}
  else if(o.kind==='book'){ctx.fillRect(x-9,y-6,18,13);ctx.fillStyle='#c8bca1';ctx.fillRect(x,y-5,2,12)}
  else if(o.kind==='clock'){ctx.fillRect(x-8,y-11,16,16);ctx.fillStyle='#eee3c9';ctx.fillRect(x-5,y-8,10,10)}
  else if(o.kind==='drink'){ctx.fillRect(x-4,y-12,8,18);ctx.fillStyle='#eff2e1';ctx.fillRect(x-3,y-5,6,7)}
  else{ctx.fillRect(x-9,y-10,18,17);ctx.fillStyle='#af9986';ctx.fillRect(x-7,y-8,14,8)}
  ctx.restore();
 }
 const activeRoomObj=roomList.find(q=>q.i===snapshot.room);
 if(!activeRoomObj)return;
 // Naturally occurring background behaviour; no camera zoom, hint sound or prompt.
 const o=at(activeRoomObj,Math.min(8,activeRoomObj.w-2),Math.min(5,activeRoomObj.h-2));
 const cycle=(t+activeRoomObj.i*3)%19;
 if(activeRoomObj.type==='cafe'||activeRoomObj.type==='gym'||activeRoomObj.type==='mart'||activeRoomObj.type==='gasshop'){
  ctx.save();ctx.fillStyle='#8e665d';ctx.fillRect(o.x-3,o.y-10,7,8);
  if(cycle<12){ctx.fillStyle='#eee5cc';ctx.fillRect(o.x-8,o.y,14,6)}
  else if(cycle<15){ctx.fillStyle='#eee5cc';ctx.fillRect(o.x-4,o.y,8,3)}
  // The demonstration repeats at the same moment every day.
  ctx.restore();
 }
}
function update(){
 const snapshot=B.snapshot();
 if(!snapshot.ready){if(hud)hud.hidden=true;if(inspect)inspect.hidden=true;requestAnimationFrame(update);return}
 hud.hidden=false;
 if(snapshot.room!==activeRoom){
  activeRoom=snapshot.room;
  if(snapshot.room>=0){const area=sceneOf(snapshot.room,snapshot);visit(area)}
  else{renderHUD()}
 }
 if(modal.hidden){
  near=nearest(snapshot);
  inspect.hidden=!near;
  if(near)inspect.textContent='EXAMINE [E]';
 }else inspect.hidden=true;
 requestAnimationFrame(update);
}
create();renderHUD();requestAnimationFrame(update);
window.RealCityWorld={
 enabled:true,draw,entered:()=>{renderHUD()},isInspecting:()=>!modal.hidden,openPhone,nearest,
 canEnterOther:()=>Boolean(state.flags.classroom||state.flags.market||state.flags.work)
};
})();
