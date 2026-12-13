/* REAL CITY: first-person narrative prototype. All art and text are original. */
(() => {
'use strict';
const KEY='real-city-narrative-save-v1';
const ORDER=['dorm','breakfast','classroom','market','work','evening'];
const TIMES=['07:30','08:30','09:00','12:30','13:00','19:00'];
const DISPLAY=['Wake up','Breakfast','University class','Lunch','Work shift','Evening leisure'];
const DETAILS={
 dorm:['RESIDENCE HALL','Good morning.','A wonderful day has been arranged just for you.','07:30'],
 breakfast:['MORNING GOODNESS','Your usual, of course.','Forty-seven possibilities. An easy decision.','08:30'],
 classroom:['CREATIVE THINKING 101','Think independently.','Professor Lin has prepared an answer for every question.','09:00'],
 market:['FAMILY CONVENIENCE','Make time for yourself.','Lunch can always wait. Your future cannot.','12:30'],
 work:['REAL CITY FOOD SERVICE','We are a family.','Another meaningful afternoon awaits you.','13:00'],
 evening:['RESIDENCE HALL','Enjoy your free time.','You have earned five hours of entirely scheduled leisure.','19:00'],
 other:['THE OTHER SIDE','There is no agenda.','Someone left the lights on. Nobody knows for whom.','--:--'],
 campus:['OPEN CAMPUS','The afternoon is yours.','The grass is not performing a service. It is just growing.','--:--'],
 rest:['A PLACE TO REST','Please take your time.','A meal, a window, and people who have lives beyond their jobs.','--:--']
};
const SCHEDULE=[['07:30','Wake up'],['08:30','Breakfast · egg pancake & black tea'],['09:00','Required course'],['12:30','Buy lunch'],['13:00','Work shift'],['18:00','Return to residence'],['19:00','REAL CITY · leisure time'],['23:30','Sleep']];
const SIMS=[
['RESIDENCE','A person wakes at 07:30, turns off the alarm and accepts the schedule.'],
['BREAKFAST','The cashier hands the same meal to each customer without looking at the order.'],
['CLASSROOM','Twenty students copy the same sentence at the same moment.'],
['CONVENIENCE STORE','A customer purchases a drink. Lunch disappears from their calendar.'],
['FOOD SERVICE','Each completed order is replaced by the next, identical order.'],
['REAL CITY','Someone watches their character wake up. The character opens another game.']
];
const ECHOES=[
['Mara','I thought I had reached the end. Then nobody told me what to do tomorrow.'],
['Jules','Perhaps the people outside are happy. Does that make them any less real?'],
['Robin','I still go to class. I just know I could choose not to.'],
['June','Sometimes I miss knowing exactly what to do when I woke up.'],
['Sol','We watch everyone repeat themselves. Sometimes I wonder whether we are doing the same.'],
['Ari','You know how the city works now. What do you want to do with this afternoon?']
];
const el=id=>document.getElementById(id);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&quot;','\'':'&#39;'}[c]));
const makeSave=()=>({version:1,day:1,scene:'dorm',flags:{breakfast:false,classroom:false,market:false,work:false},inventory:[],notes:[],visited:['dorm'],daily:{},otherEntry:'classroom',meal:'Egg pancake and black tea',bookTears:0,gameDepth:0});
let state=makeSave();
try{let parsed=JSON.parse(localStorage.getItem(KEY));if(parsed?.version===1&&Number.isInteger(parsed.day)&&parsed.day>0&&parsed.flags&&parsed.daily&&Array.isArray(parsed.inventory)&&Array.isArray(parsed.visited))state={...makeSave(),...parsed}}catch{}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const has=item=>state.inventory.includes(item);
const add=item=>{if(!has(item))state.inventory.push(item);persist()};
const note=(content)=>{if(!state.notes.includes(content)){state.notes.push(content);persist()}};
const mark=flag=>{
  const first=!state.flags[flag];
  state.flags[flag]=true;persist();
  if(first&&window.parent!==window){
    // Only a narrative discovery crosses into the shared Firebase city.
    window.parent.postMessage({source:'real-city-life',type:'discovery',flag},location.origin);
  }
};
let captionTimer=0,dialogFocus=null,interactionFocus=null,phoneFocus=null,dragCleanup=null;
function caption(msg,duration=4300){const node=el('sceneCaption');clearTimeout(captionTimer);node.textContent=msg;node.hidden=false;captionTimer=setTimeout(()=>node.hidden=true,duration)}
function notice(msg){el('notice').textContent=msg}
function view(){let id=state.scene,info=DETAILS[id]||DETAILS.dorm;
 el('sceneSvg').innerHTML=window.RealCityArt.render(id,state);
 el('locationBadge').textContent=info[0]+' · '+info[3];
 el('sceneHeading').textContent=info[1];el('sceneDescription').textContent=info[2];
 el('sceneWeather').textContent=id==='other'?'SIGNAL UNAVAILABLE':id==='evening'?'CLEAR SKIES · 20°C':'SUNNY · 24°C';
 el('dateBadge').textContent='MON / DAY '+String(state.day).padStart(2,'0');
 el('timeBadge').textContent=info[3];el('sceneTagline').textContent=id==='other'?'No one has set an appointment for this room.':id==='evening'?'Your leisure time is proceeding exactly as planned.':'Everything is going according to plan.';
 el('timeline').innerHTML=SCHEDULE.slice(0,7).map((x,i)=>{const current=ORDER.indexOf(id);return `<li class="${i===current?'current':i<current?'past':''}"><span>${x[0]}</span><i class="line"></i>${safe(x[1])}</li>`}).join('');
 const idx=ORDER.indexOf(id),isOutside=idx<0;
 el('backBtn').disabled=(idx===0&&!isOutside);el('backBtn').textContent=isOutside?'← BACK TO THE CITY':'← PREVIOUS STOP';
 el('nextBtn').textContent=isOutside?'RETURN TO THE CITY →':idx===5?'GO TO SLEEP →':'CONTINUE THE DAY →';
 const classWait=id==='classroom'&&state.daily.classSeenAt&&Date.now()-state.daily.classSeenAt<12000;
 el('nextBtn').disabled=Boolean(classWait);
 if(classWait)el('nextBtn').textContent='CLASS IS IN SESSION';
 notice(id==='other'?'The calendar cannot find this location.':id==='evening'?'Free time begins now. Enjoy your evening.':'Today is looking lovely.');
 if(state.flags.breakfast&&id==='breakfast')notice('New combinations are on the menu today.');
 if(state.flags.work&&id==='work')notice('The orders are still arriving. You may sit down if you wish.');
 if(!state.visited.includes(id)){state.visited.push(id);persist()}
}
function setScene(id){if(!DETAILS[id])return;
 state.scene=id;
 if(id==='classroom'&&!state.daily.classSeenAt){state.daily.classSeenAt=Date.now();setTimeout(()=>{if(state.scene==='classroom')view()},12050)}
 persist();view();el('sceneFrame').scrollIntoView({behavior:'smooth',block:'start'});
}
function nextDay(){state.day++;state.daily={};state.gameDepth=0;state.scene='dorm';persist();view();caption('The alarm rings at 07:30. The weather has not changed.');}
function travel(dir=1){if(!el('dialog').hidden||!el('interaction').hidden||!el('phone').hidden)return;
 if(!ORDER.includes(state.scene)){setScene(state.otherEntry&&ORDER.includes(state.otherEntry)?state.otherEntry:'evening');return}
 const i=ORDER.indexOf(state.scene);
 if(state.scene==='classroom'&&!state.flags.classroom&&state.daily.classSeenAt&&Date.now()-state.daily.classSeenAt<12000&&dir>0){caption('The professor is still speaking.');return}
 if(i===5&&dir>0){nextDay();return}
 let index=Math.max(0,Math.min(5,i+dir));setScene(ORDER[index]);
 if(index===3&&!state.flags.market)caption('Your phone reminds you that work starts at 13:00.');
}
function getOut(){const origin=ORDER.includes(state.otherEntry)?state.otherEntry:'evening';setScene(origin)}
function other(){state.otherEntry=state.scene;state.scene='other';persist();closeInteraction();closeDialog();document.body.classList.add('enter-effect');setTimeout(()=>document.body.classList.remove('enter-effect'),550);view();caption('The air feels different here.',3300)}
function dial(title,body,choices=[],eyebrow='A PERFECTLY NORMAL CONVERSATION'){
 dialogFocus=document.activeElement;el('dialogTitle').textContent=title;el('dialogEyebrow').textContent=eyebrow;el('dialogBody').innerHTML=body;const actions=el('dialogActions');actions.replaceChildren();
 choices.forEach((choice,i)=>{let btn=document.createElement('button');btn.textContent=choice.label;btn.className=choice.secondary?'secondary':'';btn.addEventListener('click',()=>{closeDialog();choice.run?.()});actions.appendChild(btn)});
 el('dialog').hidden=false;el('dialogClose').focus();}
function closeDialog(){el('dialog').hidden=true;if(dialogFocus?.isConnected)dialogFocus.focus()}
function interaction(title,html,eyebrow='A CLOSER LOOK'){
 interactionFocus=document.activeElement;dragCleanup?.();dragCleanup=null;el('interactionTitle').textContent=title;el('interactionEyebrow').textContent=eyebrow;el('interactionBody').innerHTML=html;el('interactionFooter').replaceChildren();el('interaction').hidden=false;el('interactionClose').focus();}
function footer(label,fn,secondary=false){let b=document.createElement('button');b.className=secondary?'subtle-btn':'interact-button';b.type='button';b.textContent=label;b.addEventListener('click',fn);el('interactionFooter').append(b)}
function closeInteraction(){dragCleanup?.();dragCleanup=null;el('interaction').hidden=true;if(interactionFocus?.isConnected)interactionFocus.focus()}
function phone(){phoneFocus=document.activeElement;renderPhone();el('phone').hidden=false;el('phoneClose').focus()}
function closePhone(){el('phone').hidden=true;if(phoneFocus?.isConnected)phoneFocus.focus()}
function renderPhone(){const c=el('phoneContent');c.innerHTML=`<div class="tiny-label">SCHEDULED FOR TODAY</div>${SCHEDULE.map(([time,name])=>`<div class="phone-schedule"><span>${time}</span><span>${safe(name)}</span></div>`).join('')}<p class="phone-info">We have automatically planned the life most suited to you.</p><div class="tiny-label">YOUR PERSONAL CALENDAR</div><form id="appointmentForm" class="phone-add"><input id="appointment" type="text" maxlength="70" autocomplete="off" aria-label="Add your own activity" placeholder="Add your own activity"><button type="submit">ADD</button></form><p class="phone-info" id="appointmentResult">All your time has been thoughtfully allocated.</p><div class="tiny-label">PERSONAL OBSERVATIONS</div><div id="phoneNotes">${state.notes.length?state.notes.map(n=>`<div class="phone-note">${safe(n)}</div>`).join(''):'<p class="phone-info">Nothing to record yet.</p>'}</div><button id="startNewLife" class="subtle-btn" style="width:100%;margin-top:20px">START A NEW SAVE</button>`;
 el('appointmentForm').addEventListener('submit',e=>{e.preventDefault();const entry=el('appointment').value.trim();el('appointmentResult').textContent=entry?'We cannot identify the completion criteria for this activity. Would you like assistance?':'All your time has been thoughtfully allocated.';if(entry)note('I tried adding something of my own to MY LIFE. The calendar could not recognize it.');});
 el('startNewLife').addEventListener('click',()=>{if(!confirm('Erase this narrative save and begin again on Day 1?'))return;state=makeSave();persist();closePhone();view()});
}
function basic(title,description,choices=[],eyebrow){dial(title,`<p>${description}</p>`,choices,eyebrow)}
function say(title,quote,choices=[],extra=''){dial(title,`<p class="quote">“${safe(quote)}”</p>${extra?'<p>'+extra+'</p>':''}`,choices)}
function simpleObject(id){const s=state.scene,at=ORDER.indexOf(s);
 if(s==='dorm'||s==='evening'){
 if(id==='alarm')return basic('Alarm clock','The alarm is set for 07:30. You can choose a different sound, but not a different time.',[{label:'Try a different ringtone',run:()=>caption('A new melody plays at exactly 07:30.')},{label:'Keep the usual',run:()=>caption('A pleasant way to begin the day.')}]);
 if(id==='phone'||id==='calendar')return phone();
 if(id==='wardrobe')return basic('Wardrobe','There are twenty outfits. Each one is the same color and cut. Your personal style has been simplified for your convenience.');
 if(id==='poster')return basic('Be yourself','The poster reads: BE YOURSELF. Underneath is a small, neatly printed map: WAKE → STUDY → WORK → REST → REPEAT.',[], 'RESIDENCE HALL · POSTER');
 if(id==='yearbook')return basic('Graduation yearbook','Every student was promised infinite possibilities. Every student wrote the same future plan.');
 if(id==='window')return basic('Outside the window','A pigeon is standing still on the ledge. You look away for a moment. It is standing in precisely the same place.');
 if(id==='bed')return basic('Your bed','The blanket has been folded exactly as you left it yesterday. You are almost certain you were asleep here last night.');
 if(id==='computer')return s==='evening'?computer():basic('REAL CITY','There is only one game installed. Its name is REAL CITY. A note on the screen says: AVAILABLE DURING LEISURE HOURS.');
 }
 if(s==='breakfast'){
 if(id==='aunt')return aunt();
 if(id==='menu')return basic('Breakfast menu',state.flags.breakfast?'Egg pancake, hash browns, sandwiches, milk tea, black tea, and seasonal produce. Some ingredients are unavailable today.':'A hundred combinations for a truly unique morning. You scan the menu. Your usual has already been selected.');
 if(id==='slip')return slip();
 if(id==='eraser'){add('eraser');caption('You pick up a small eraser.');return}
 if(id==='kitchen')return basic('Behind the counter',state.flags.breakfast?'Flour, fresh eggs, tea leaves, vegetables. Each ingredient came here through farms, markets and someone’s work.':'There are no visible ingredients on the preparation counter. Every finished plate appears from the same spot.');
 if(id==='customer')return basic('A customer in the corner','A customer is looking at a paper slip. They make a small movement with their hand, pause, then pass the paper across the counter. The cook looks surprised for a moment.');
 if(id==='feedback')return basic('Customer suggestions','WE VALUE YOUR VOICE. The slot has been sealed from the inside.');
 if(id==='clock')return basic('Wall clock','It says 08:17. It has said 08:17 for as long as you can remember.');
 }
 if(s==='classroom'){
 if(id==='professor')return say('Professor Lin','The purpose of university is to cultivate independent thought. Please memorize the correct answer. Everyone should have a dream, provided it follows our learning plan. Freedom is important. Please remain seated. This will be on the exam.');
 if(id==='projector')return basic('Lecture slides','There are no stupid questions. Only standardized answers.\n\nEvery individual is unique. Please remain identical.');
 if(id==='textbook')return textbook();
 if(id==='classmates')return basic('Your classmates','Every notebook contains the same notes, down to the spelling mistakes. Someone in the back row looks toward the window and lifts the corner of their textbook.');
 if(id==='window')return basic('Classroom windows','A pigeon steps across the windowsill. It has not filled out a form.');
 if(id==='door')return basic('Free exit','The sign on the door says FREE ENTRY AND EXIT. The handle does not turn. It is most likely a temporary inconvenience.');
 if(id==='pigeon')return basic('A pigeon','It turns, walks three steps, and vanishes behind the edge of the window.');
 }
 if(s==='market'){
 if(id==='fridge'){add('tea');return basic('Cold drinks','You take a bottle of Honey Apple Orange Earl Grey. It feels cold in your hand.');}
 if(id==='microwave')return portal();
 if(id==='cashier')return checkout();
 if(id==='shelf')return basic('Aisles','Plenty of products. Hundreds of brightly printed labels explaining how much time each one will save you.');
 if(id==='clock')return basic('Wellness reminder','EAT WELL. LIVE WELL. The clock above the microwave reads 12:29. Another by the till says 12:43.');
 if(id==='seat')return basic('Dining area','WELCOME, TAKE A MOMENT TO RELAX. The chairs have all been stacked away.');
 if(id==='npc')return basic('Another customer','A person with a drink stands near the oven. They wait for a moment, then disappear behind the shelving. No one behind the counter looks up.');
 }
 if(s==='work'){
 if(id==='manager')return say('Shift supervisor',state.flags.work?'Have a good afternoon. You know, I used to paint landscapes. I haven’t done that in years.':'Today is a very important day! Every meal represents our promise to the customer. We are one big family, and if we all give a little more, we can grow together. Thank you for your hard work!');
 if(id==='orders'){state.daily.orders=(state.daily.orders||0)+1;persist();return basic('Order display',state.flags.work?'There are orders coming in. They are not yours unless you decide to take one.':'Order #'+String(830+(state.daily.orders||0)).padStart(4,'0')+' has been completed. Another order appears immediately. The queue remains exactly the same length.');}
 if(id==='badge')return badge();
 if(id==='sink')return basic('Handwashing station','The sink is running. Water falls into a stainless-steel basin. A colleague moves a laminated card under the tap.');
 if(id==='coworker')return say('A coworker',state.flags.work?'I actually like cooking. I just want time to play guitar and eat with my family too.':'Busy afternoon, isn’t it? I should get back to it.');
 if(id==='locker')return basic('Employee lockers','Every locker contains the same photograph of a smiling family. One name tag has been written over so many times it is unreadable.');
 if(id==='dish')return basic('Freshly prepared food','A completed dish disappears the moment it passes the serving counter. The next ticket is already printing.');
 }
 if(s==='other'){
 if(id.startsWith('monitor')){const index=Number(id.slice(7)),sim=SIMS[index];return basic('CAM '+String(index+1).padStart(2,'0')+' / '+sim[0],sim[1]+' The image is a simulation of the city, not a feed from another player.');}
 if(id==='residents')return residents();
 if(id==='rules')return basic('Writing on the wall','TRULY FREE PEOPLE MUST NEVER GO BACK. Someone has drawn a question mark underneath it.');
 if(id==='exit')return basic('An unmarked door','It isn’t locked. No one tells you where you should go.',[{label:'Return to the street',run:getOut},{label:'Walk to campus',run:()=>setScene('campus')},{label:'Find somewhere to eat',run:()=>setScene('rest')}]);
 }
 if(s==='campus'){
 if(id==='library')return basic('The library','Books disagree with one another. No answer key is attached. The librarian has a favourite novel, but won’t say which unless you ask.');
 if(id==='pigeon')return basic('Pigeon','It is very interested in a crumb. No other purpose has been assigned to its afternoon.');
 if(id==='grass')return basic('A patch of grass','You can sit here as long as you like. No timer appears.');
 if(id==='person')return say('A student','I skipped class last week, and the world continued. I still go most days. I like learning.');
 }
 if(s==='rest'){
 if(id==='meal')return basic('A meal at your own pace','The kitchen serves food that someone had to grow, deliver and cook. You can sit down and taste it without watching a timer.');
 if(id==='worker')return say('A worker','I like making sandwiches. My sister visits on Tuesdays. We disagree on the best filling. It’s a very serious argument.');
 if(id==='window')return basic('The street outside','People are walking to different places. Some do not appear to be in any hurry.');
 if(id==='seat')return basic('A quiet table','You can rest here. You don’t need to have earned it.');
 }
}
function aunt(){if(state.flags.breakfast){return say('Breakfast shop owner','You want something different today? Sure, let me see what we have. Some things are sold out, though.',[{label:'Order something for yourself',run:foodEditor},{label:'Ask where the food comes from',run:()=>basic('The cook','Eggs from a small farm, flour from wheat, tea leaves from a plantation. My brother drives the deliveries. It’s a lot of people for one breakfast.')}]);}
 if(state.daily.ordered){return say('Breakfast shop owner','The usual, right? I knew you would love it. Your receipt is waiting on the counter.');}
 return say('Breakfast shop owner','Hey, sweetheart! Egg pancake and black tea, like always?',[
 {label:'Yes, please.',run:takeUsual},{label:'Egg pancake and black tea.',run:takeUsual}
 ]);
}
function takeUsual(){state.daily.ordered=true;persist();caption('“There you go! I knew it was your favourite.”')}
function slip(){if(state.flags.breakfast)return foodEditor();
 if(!has('eraser'))return basic('Your order slip','EGG PANCAKE + BLACK TEA. Printed at 08:26. You arrived at 08:30. The ink is perfectly dry.');
 interaction('Order slip',`<div class="paper"><div class="paper-head">MORNING GOODNESS · CUSTOMER COPY</div><p>Printed 08:26 · Served 08:30</p><div class="scratch-stage" id="scratchSurface"><div class="scratch-under">The paper underneath is blank.</div><canvas id="scratch" width="520" height="165" aria-label="Use the eraser on the printed meal" ></canvas></div><div class="paper-stamp">PRE-APPROVED ORDER</div></div>`);
 const canv=el('scratch'),ctx=canv.getContext('2d');ctx.fillStyle='#dfc8a7';ctx.fillRect(0,0,520,165);ctx.fillStyle='#6e5041';ctx.font='bold 25px Georgia';ctx.fillText('EGG PANCAKE + BLACK TEA',36,85);ctx.font='12px monospace';ctx.fillText('THIS ORDER HAS ALREADY BEEN SUBMITTED',36,118);
 scratchCanvas(canv,()=>{mark('breakfast');note('The printed breakfast order came before I arrived. Erasing it made the page writable.');closeInteraction();foodEditor()});
}
function scratchCanvas(canvas,complete){const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;let drawing=false,previous=null,finished=false;
 const coords=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height}};
 const draw=(a,b)=>{ctx.save();ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.lineWidth=47;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore()};
 function pct(){const d=ctx.getImageData(0,0,w,h).data;let transparent=0,samples=0;for(let y=8;y<h;y+=10)for(let x=8;x<w;x+=10){samples++;if(d[(y*w+x)*4+3]<75)transparent++}return transparent/samples}
 const down=e=>{if(finished)return;e.preventDefault();drawing=true;previous=coords(e);canvas.setPointerCapture?.(e.pointerId);draw(previous,previous)};
 const move=e=>{if(!drawing)return;e.preventDefault();const p=coords(e);draw(previous,p);previous=p};
 const up=e=>{if(!drawing)return;drawing=false;try{canvas.releasePointerCapture(e.pointerId)}catch{};if(pct()>.36&&!finished){finished=true;setTimeout(complete,450)}};
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 dragCleanup=()=>{canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up)};
}
function foodEditor(){const choices=['Egg pancake','Black tea','Hash browns','Sandwich','Pork muffin','Milk tea','Seasonal vegetables'];
 let selection=['Egg pancake','Black tea'];const draw=()=>{el('interactionBody').innerHTML=`<div class="paper"><div class="paper-head">A NEW ORDER · WRITTEN BY YOU</div><h3>What would you like?</h3><div class="food-options" id="foodOptions">${choices.map(x=>`<button class="food-option ${selection.includes(x)?'selected':''}" data-food="${safe(x)}" type="button">${safe(x)}</button>`).join('')}</div><label for="otherFood" class="dialog-meta">ANYTHING ELSE? (SUBJECT TO AVAILABLE INGREDIENTS)</label><input id="otherFood" maxlength="72" placeholder="Or write something else…" value=""><p>Some ingredients are sold out today. The cook will tell you honestly.</p></div>`;
 el('foodOptions').addEventListener('click',e=>{const b=e.target.closest('[data-food]');if(!b)return;const item=b.dataset.food;selection=selection.includes(item)?selection.filter(x=>x!==item):[...selection,item];b.classList.toggle('selected')});};
 interaction('Your own order','');draw();footer('GIVE THE ORDER TO THE COOK',()=>{const extra=el('otherFood')?.value.trim();state.meal=[...selection,...(extra?[extra]:[])].join(' + ')||'A cup of tea';persist();closeInteraction();say('Breakfast shop owner','Oh! Something different today? Let me check what we have.',[{label:'Thank you.',run:()=>caption('The owner gets to work. The menu no longer feels so small.')}],`Your order: <strong>${safe(state.meal)}</strong>. Even choosing your old favourite would have been different this time.`)})}
function textbook(){if(state.flags.classroom)return basic('Your textbook','Its pages are missing. The professor is still speaking.',[{label:'Open the door beyond the classroom',run:other}]);
 interaction('How to Become a Better You',`<div class="book" id="book"><div class="paper-head">PROPERTY OF THE SCHOOL · DO NOT ALTER</div><h3>How to Become a Better You</h3><p id="bookPage">Chapter 1: Recognizing the correct path in life.<br>Chapter 2: Making correct choices.<br>Chapter 3: Independent thought.<br>Chapter 4: Becoming unique.<br>Chapter 5: The standard answer.</p><button class="page-corner" id="pageCorner" type="button" aria-label="Touch a corner of the page"></button></div><div class="dialog-meta" id="bookStatus">A few pages feel unusually thin.</div>`);
 let page=0,dragging=false,origin=null;const corner=el('pageCorner'),book=el('book');
 const start=e=>{e.preventDefault();dragging=true;origin={x:e.clientX,y:e.clientY};corner.setPointerCapture?.(e.pointerId)};
 const move=e=>{if(!dragging)return;const d=Math.hypot(e.clientX-origin.x,e.clientY-origin.y);book.style.transform=`rotate(${-Math.min(7,d/20)}deg)`};
 const finish=e=>{if(!dragging)return;dragging=false;book.style.transform='';const d=Math.hypot(e.clientX-origin.x,e.clientY-origin.y);if(d>85){state.bookTears++;persist();book.classList.add('tearing');el('bookStatus').textContent='A strip of paper separates from the binding. The professor has not paused.';el('bookPage').innerHTML='The standard answer is missing. The remaining page is still attached.';if(state.bookTears>=2){mark('classroom');note('I tore the textbook. For a moment, the classroom carried on without me.');setTimeout(other,850)}}else{page++;el('bookPage').innerHTML=page%2?'It is important to think for yourself.<br><br>Consult the approved answer key.<br><br>Do not revise this page.':'Chapter 3: Independent thought.<br><br>See chapter 1 for the correct answer.'}};
 corner.addEventListener('pointerdown',start);corner.addEventListener('pointermove',move);corner.addEventListener('pointerup',finish);corner.addEventListener('pointercancel',finish);
 dragCleanup=()=>{corner.removeEventListener('pointerdown',start);corner.removeEventListener('pointermove',move);corner.removeEventListener('pointerup',finish);corner.removeEventListener('pointercancel',finish)};
}
function checkout(){if(state.flags.market)return say('Shop assistant','There’s a place to sit by the window now. I finish my shift at six. Sometimes I go out for dinner with friends.');
 if(!has('tea'))return say('Shop assistant','Good afternoon! Are you getting your usual drink?');
 state.daily.boughtTea=true;state.daily.lunchCancelled=true;persist();return basic('Automatic appointment update','Your purchase has been confirmed. Your work shift begins in 15 minutes. To prevent lateness, your lunch appointment has been cancelled.\n\nLUNCH: SKIPPED · PUNCTUALITY: 100%\n\nThank you for taking responsibility for your life.');}
function portal(){if(state.flags.market)return basic('The machine','The oven looks normal. Sometimes the space behind the glass stretches farther than the wall.',[{label:'Look beyond the glass',run:other}]);
 if(!has('tea'))return basic('An ordinary appliance','A small oven sits behind the counter. The reflection in its glass seems deeper than the cabinet.');
 interaction('A very ordinary appliance',`<p>The drink is cool to the touch. The machine has a display that shows shapes you do not recognize.</p><div class="portal-layout"><div class="draggable" id="drinkDrag" role="button" tabindex="0" aria-label="Bottle"><span style="font-size:43px">🧃</span><strong>HONEY APPLE ORANGE EARL GREY</strong></div><div class="portal-well" id="portalTarget"><span style="font:12px var(--mono)">□ &nbsp; ◇ &nbsp; □<br>......</span></div></div><p class="dialog-meta">The room seems to fold slightly around the machine.</p>`);
 initDrag(el('drinkDrag'),el('portalTarget'),()=>{mark('market');note('The convenience-store oven contained an impossible space, not a normal kitchen.');closeInteraction();caption('The space inside stretches beyond its walls.',1200);setTimeout(other,950)});
}
function initDrag(item,target,done){if(!item||!target)return;let start=null,active=false;const down=e=>{if(e.type==='pointerdown')e.preventDefault();start={x:e.clientX,y:e.clientY};active=true;item.classList.add('dragging');item.setPointerCapture?.(e.pointerId)};
 const move=e=>{if(!active)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;item.style.transform=`translate(${dx}px,${dy}px)`};
 const up=e=>{if(!active)return;active=false;item.classList.remove('dragging');const a=item.getBoundingClientRect(),b=target.getBoundingClientRect();const overlap=a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;item.style.transform='';if(overlap)done()};
 item.addEventListener('pointerdown',down);item.addEventListener('pointermove',move);item.addEventListener('pointerup',up);item.addEventListener('pointercancel',up);
 const key=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();done()}};item.addEventListener('keydown',key);
 dragCleanup=()=>{item.removeEventListener('pointerdown',down);item.removeEventListener('pointermove',move);item.removeEventListener('pointerup',up);item.removeEventListener('pointercancel',up);item.removeEventListener('keydown',key)};
}
function badge(){if(state.flags.work)return basic('A blank badge','The plastic card has no job title or number. Your supervisor continues preparing orders.');
 interaction('Employee identification',`<p>Your identity has been helpfully summarized on a single laminated card.</p><div class="wash-layout"><div class="draggable" id="badgeDrag" tabindex="0" role="button" aria-label="Identification badge"><div>REAL CITY FOOD SERVICE</div><strong>FOOD SERVICE WORKER</strong><div>RC-0830 · ON DUTY</div></div><div class="wash-sink" id="sinkTarget"><span style="font-size:51px">♒</span><span>RUNNING WATER</span></div></div>`);
 initDrag(el('badgeDrag'),el('sinkTarget'),washBadge);
}
function washBadge(){interaction('Employee identification',`<div class="paper"><div class="paper-head">REAL CITY FOOD SERVICE</div><div class="scratch-stage" id="washSurface"><div class="scratch-under">A plain, unmarked card.</div><canvas id="washCanvas" width="520" height="165" aria-label="Rub the ink on the card"></canvas></div><p>Water runs over the surface. The plastic feels smooth underneath.</p></div>`);
 const canvas=el('washCanvas'),ctx=canvas.getContext('2d');ctx.fillStyle='#e6e6d6';ctx.fillRect(0,0,520,165);ctx.strokeStyle='#899b90';ctx.strokeRect(21,14,477,133);ctx.fillStyle='#4e6561';ctx.font='bold 23px Arial';ctx.fillText('RC-0830',40,69);ctx.font='19px Arial';ctx.fillText('FOOD SERVICE WORKER',40,105);ctx.font='15px Arial';ctx.fillText('STATUS: ON DUTY',40,133);
 scratchCanvas(canvas,()=>{mark('work');note('I washed the words off my employee badge. The orders continued without me.');closeInteraction();say('Shift supervisor','Oh, heading out? Okay. I hope you get some rest.',[{label:'Walk outside',run:other},{label:'Stay a little longer',run:()=>caption('The orders continue. You are not standing in front of them.')}])});
}
function computer(){const depth=state.gameDepth||0;interaction('REAL CITY',`<div class="scene-reveal"><p style="font:10px var(--mono);color:#b2d6bd">YOUR LIFE. YOUR CHOICE. / OPEN WORLD</p><p style="font:27px 'Fraunces',Georgia,serif">A perfectly ordinary morning.</p><div style="height:160px;display:grid;place-items:center;background:linear-gradient(155deg,#bcd2c2,#647d79);color:#294238;border:7px solid #49635b;margin:16px 0"><div style="width:70%;border:6px solid #d6c8a8;background:#eee1c4;height:112px;padding:12px"><span style="font:12px var(--mono)">◈ REAL CITY</span><br><span style="font:21px Georgia">07:30</span><br><span style="font:10px var(--mono)">START A BEAUTIFUL DAY</span></div></div><p>You are looking at your bedroom. In the game, the character opens a computer. On its screen, another character is waking up.</p><p class="dialog-meta">APPLICATION INSTANCE ${depth+1}</p></div>`);
 footer('OPEN REAL CITY',()=>{state.gameDepth=(state.gameDepth||0)+1;persist();computer()});
 footer('CLOSE THE GAME',()=>{closeInteraction();dial('A quiet room','<p>The screen goes dark. The city continues outside your window. Nothing asks you what to do now.</p>',[
 {label:'Go to sleep',run:nextDay},{label:'Leave the room for a while',run:()=>setScene('campus')},...((state.flags.classroom||state.flags.market||state.flags.work)?[{label:'Return to the unmarked door',run:other}]:[])
 ],'EVENING · YOUR TIME')},true);
}
function residents(){dial('People without appointments',`<p>Six people are talking in the corner. They do not agree on what this room means.</p><div class="people-grid" id="residentsList">${ECHOES.map(([name],i)=>`<button type="button" data-person="${i}">${safe(name)}</button>`).join('')}</div>`,[], 'THE OTHER SIDE');
 el('residentsList').addEventListener('click',e=>{const b=e.target.closest('[data-person]');if(!b)return;const [name,quote]=ECHOES[Number(b.dataset.person)];closeDialog();say(name,quote,[{label:'Continue listening',run:residents},{label:'Just sit here for a while',run:()=>caption('For once, the silence does not require a response.')}])});
}
function objectClick(id){try{simpleObject(id)}catch(e){console.error('REAL CITY interaction error:',id,e);caption('The moment passes without an answer.')}}
// A nearby place in the multiplayer city can open this specific first-person scene.
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==window.parent)return;
  if(event.data?.source==='free-city-life'&&event.data.type==='visit'&&DETAILS[event.data.scene]){
    if(!el('dialog').hidden||!el('interaction').hidden||!el('phone').hidden)return;
    setScene(event.data.scene);
  }
});
el('sceneSvg').addEventListener('click',e=>{const g=e.target.closest('[data-object]');if(g)objectClick(g.dataset.object)});
el('sceneSvg').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest('[data-object]');if(g){e.preventDefault();objectClick(g.dataset.object)}});
el('backBtn').addEventListener('click',()=>travel(-1));el('nextBtn').addEventListener('click',()=>travel(1));
el('phoneButton').addEventListener('click',phone);el('phoneClose').addEventListener('click',closePhone);
el('dialogClose').addEventListener('click',closeDialog);el('interactionClose').addEventListener('click',closeInteraction);
for(const [id,close] of [['dialog',closeDialog],['interaction',closeInteraction],['phone',closePhone]])el(id).addEventListener('click',e=>{if(e.target===el(id))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!el('phone').hidden)closePhone();else if(!el('interaction').hidden)closeInteraction();else if(!el('dialog').hidden)closeDialog()}if(e.key==='ArrowRight'&&e.altKey){e.preventDefault();travel(1)}if(e.key==='ArrowLeft'&&e.altKey){e.preventDefault();travel(-1)}});
let waitTick=setInterval(()=>{if(state.scene==='classroom'&&state.daily.classSeenAt&&Date.now()-state.daily.classSeenAt>=12000&&el('nextBtn').disabled)view()},1300);
window.RealCityDev={get:()=>JSON.parse(JSON.stringify(state)),go:setScene,reset:()=>{state=makeSave();persist();view()},testOther:other}; // Local manual QA helper; no remote data access.
view();
})();