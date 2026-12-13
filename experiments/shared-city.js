(() => {
"use strict";
const KEY="normal-day-shared-city-v1";
const CHANNEL="normal-day-city-v1";
const VERSION=1;
const MAX_EVENTS=20;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const events=[
{place:"cafe",label:"The barista insisted that soup is now a coffee.",gain:8,kind:"odd"},
{place:"office",label:"A blank document received Employee of the Month.",gain:9,kind:"odd"},
{place:"park",label:"A pigeon accepted the Terms of Service on behalf of humanity.",gain:11,kind:"question"},
{place:"bank",label:"The bank robber submitted an official delay request.",gain:10,kind:"odd"},
{place:"cafe",label:"A citizen noticed that every clock reads 8:17.",gain:7,kind:"question"},
{place:"park",label:"The queue for the NO QUEUE sign has doubled.",gain:12,kind:"question"}
];
const places=[
{id:"cafe",icon:"☕",title:"THE VERY NORMAL CAFÉ",desc:"One order. Forty-seven menu items.",clues:[["menu","Read the menu","There are 47 choices and all of them are regular coffee."],["clock","Check the clock","The minute hand is spinning. It is still 8:17."],["customer","Watch the customer","He spills his coffee. It is full again. Nobody reacts."]],choices:[["Order the usual","routine","A receipt prints: THANK YOU FOR YOUR FIRST VISIT, AGAIN."],["Order a bowl of soup","odd","The barista pours espresso into a soup bowl. This counts as lunch."],["Ask if time is broken","question","The barista quietly asks you to stop noticing things."]]},
{id:"office",icon:"🗂️",title:"DEPARTMENT OF EXISTENCE",desc:"Proof of existence is due before 9 AM.",clues:[["printer","Investigate the printer","The printer is printing certificates of printerhood."],["calendar","Read the calendar","Every day is a Monday. The holidays are Mondays too."],["manager","Listen to the manager","He has been promoting the same employee since the year 0000."]],choices:[["Submit your existence form","routine","Your existence is provisionally accepted."],["Submit a blank form","odd","The office applauds the empty page."],["Ask what the company makes","question","More departments, the manager says. Then he freezes."]]},
{id:"park",icon:"🌳",title:"MANDATORY LEISURE PARK",desc:"All spontaneous joy must be scheduled.",clues:[["queue","Examine the queue","Forty people are standing under a DO NOT QUEUE sign."],["pigeon","Speak to the pigeon","The pigeon would like permission to send you newsletters."],["bench","Inspect the bench","RESERVED FOR THE IDEA OF SITTING."]],choices:[["Relax on schedule","routine","Congratulations. You are relaxing correctly."],["Leave the queue","odd","You reappear at the back of the same queue."],["Question the pigeon","question","It whispers: Do you think we're the only ones?"]]},
{id:"bank",icon:"🏦",title:"CIVIC BANK",desc:"A scheduled robbery is expected at 9 AM.",clues:[["schedule","Check the schedule","9:00 robbery. 9:03 rescue. 9:04 gratitude."],["teller","Talk to the teller","The robber is required to take a numbered ticket."],["camera","Watch the security camera","It turns away whenever you look at it."]],choices:[["Wait your turn","routine","Your ticket reads 000. So does everyone's."],["Interrupt the robbery","odd","The robber begs you not to ruin the schedule."],["Ask why nobody is scared","question","The room turns towards you. Silence."]]}
];
const myId=Math.random().toString(36).slice(2,10);
const local={selected:null,clues:new Set(),choices:new Set(),feedback:"",lastToast:""};
const blank=()=>({version:VERSION,epoch:Date.now(),events:[]});
let city=blank();
let channel=null;
function valid(e){return e&&typeof e==="object"&&typeof e.id==="string"&&e.id.length<100&&typeof e.label==="string"&&e.label.length<=220&&typeof e.gain==="number"&&e.gain>=0&&e.gain<=20&&typeof e.place==="string";}
function sanitize(s){if(!s||s.version!==VERSION||!Number.isFinite(s.epoch)||!Array.isArray(s.events))return blank();return {version:VERSION,epoch:s.epoch,events:s.events.filter(valid).slice(-MAX_EVENTS)}}
function read(){try{return sanitize(JSON.parse(localStorage.getItem(KEY)))}catch{return blank()}}
function write(s){city=s;try{localStorage.setItem(KEY,JSON.stringify(s))}catch{};try{channel?.postMessage(s)}catch{};render()}
function sync(incoming){const s=sanitize(incoming);if(s.epoch>city.epoch){city=s;render();return}if(s.epoch<city.epoch)return;let events=new Map(city.events.map(e=>[e.id,e]));for(const e of s.events)events.set(e.id,e);const merged=[...events.values()].sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id)).slice(-MAX_EVENTS);if(merged.length===city.events.length&&merged.every((e,i)=>e.id===city.events[i]?.id))return;city={...city,events:merged};try{localStorage.setItem(KEY,JSON.stringify(city))}catch{};render()}
city=read();
try{channel=new BroadcastChannel(CHANNEL);channel.onmessage=e=>sync(e.data)}catch{}
window.addEventListener("storage",e=>{if(e.key===KEY)sync(read())});
const score=()=>Math.min(100,city.events.reduce((n,e)=>n+e.gain,0));
const tier=()=>score()<25?0:score()<55?1:score()<85?2:3;
function report(){
const t=tier(),s=score();
$("#incident-count").textContent=String(city.events.length).padStart(3,"0");
$("#instability").textContent=s+"%";
$("#meter-fill").style.width=s+"%";
$("#public-status").textContent=["ALL SYSTEMS NORMAL","UNUSUAL NORMALITY","EVERYTHING IS FINE","PLEASE STOP NOTICING"][t];
$("#city-tag").textContent=["STABLE","NORMALISH","STILL STABLE","NOTHING WRONG"][t];
$("#time").textContent=t>1?"08:18":"08:17";
const alert=$("#alert");
alert.classList.toggle("strange",t>1);
alert.textContent=["Your city is operating at full normality. Nothing to report.","Municipal notice: pigeons are temporarily allowed to be managers.","ATTENTION: all citizens must deny that the buildings just moved.","OFFICIAL STATEMENT: THE CITY HAS ALWAYS BEEN LIKE THIS. PLEASE STOP NOTICING."][t];
$("#feed").innerHTML=city.events.length?city.events.slice().reverse().slice(0,8).map(e=>'<li><span>LOG</span><div>'+esc(e.label)+'</div></li>').join(""):'<li class="empty">No unusual incidents have been reported. This is highly reassuring.</li>';
}
function makeEvent(place,kind,label,gain){
const ev={id:myId+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),place,kind,label,gain,time:Date.now()};
let fresh=read();
if(fresh.epoch>city.epoch)city=fresh;
if(fresh.epoch===city.epoch){const map=new Map(city.events.map(e=>[e.id,e]));fresh.events.forEach(e=>map.set(e.id,e));city.events=[...map.values()].sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id)).slice(-MAX_EVENTS)}
write({...city,events:[...city.events,ev].slice(-MAX_EVENTS)});
if(score()>=55){document.body.classList.add("pulse");setTimeout(()=>document.body.classList.remove("pulse"),700)}
}
function renderScene(){
const target=$("#scene"),p=places.find(p=>p.id===local.selected);
if(!p){target.hidden=true;target.innerHTML="";return}
target.hidden=false;
target.innerHTML='<div class="scene-head"><div><p class="kicker">YOU HAVE ARRIVED · '+esc(p.title)+'</p><h2>'+esc(p.desc)+'</h2></div><button class="btn secondary" data-action="close">← CITY</button></div>'+
'<p>Everything here is operating correctly. You may examine your surroundings.</p>'+
'<div class="clues">'+p.clues.map(c=>'<button class="clue" data-action="clue" data-id="'+esc(c[0])+'">'+(local.clues.has(p.id+":"+c[0])?"✓ ":"+ ")+esc(c[1])+'</button>').join("")+'</div>'+
'<div class="scene-result" role="status">'+esc(local.feedback||"You have a peculiar feeling that someone else has been here.")+'</div>'+
'<p class="kicker" style="margin-top:24px">YOUR NEXT ACTION / THIS CHOICE MAY AFFECT THE CITY</p>'+
'<div class="actions">'+p.choices.map((c,i)=>'<button class="btn" data-action="choose" data-id="'+i+'" '+(local.choices.has(p.id)?"disabled":"")+'>'+esc(c[0])+'</button>').join("")+'</div>';
}
function render(){report();$("#districts").innerHTML=places.map(p=>'<button class="district" data-action="place" data-id="'+esc(p.id)+'"><span class="icon">'+p.icon+'</span><strong>'+esc(p.title)+'</strong><small>'+(local.choices.has(p.id)?"VISITED · CHOICE RECORDED":"OPEN TO THE PUBLIC")+' ↗</small></button>').join("");renderScene()}
document.addEventListener("click",e=>{
const b=e.target.closest("[data-action]");if(!b)return;
const a=b.dataset.action,id=b.dataset.id;
if(a==="place"){local.selected=id;local.feedback="";render();$("#scene").scrollIntoView({behavior:"smooth",block:"start"})}
if(a==="close"){local.selected=null;local.feedback="";render()}
if(a==="clue"){const p=places.find(x=>x.id===local.selected),c=p?.clues.find(x=>x[0]===id);if(!c)return;local.clues.add(p.id+":"+id);local.feedback=c[2];renderScene()}
if(a==="choose"){const p=places.find(x=>x.id===local.selected),c=p?.choices[Number(id)];if(!c||local.choices.has(p.id))return;local.choices.add(p.id);local.feedback=c[2];if(c[1]==="routine"){render();return}
const gain=c[1]==="question"?15:10;
makeEvent(p.id,c[1],p.title+": "+c[2],gain);render()}
});
$("#simulate").addEventListener("click",()=>{const e=events[Math.floor(Math.random()*events.length)];makeEvent(e.place,e.kind,"A different citizen: "+e.label,e.gain)});
$("#clear").addEventListener("click",()=>{if(!confirm("Reset the shared local city for every open tab in this browser?"))return;const next=blank();next.epoch=Math.max(Date.now(),city.epoch+1);local.clues.clear();local.choices.clear();local.feedback="";local.selected=null;write(next)});
render();
})();