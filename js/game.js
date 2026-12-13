(() => {
"use strict";
const $=q=>document.querySelector(q), main=$("#main"), status=$("#topStatus"), info=$("#toolbarInfo");
const places = window.NORMAL_DAY_PLACES;
const state={visited:new Set(),found:new Set(),choices:{},history:[],selected:null,feedback:"",ended:false};
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const button=(label,cmd,cls="")=>'<button class="btn '+cls+'" data-cmd="'+safe(cmd)+'">'+safe(label)+'</button>';
const noticed=()=>state.found.size+Object.values(state.choices).filter(v=>v==="question"||v==="odd").length;
const questions=()=>Object.values(state.choices).filter(v=>v==="question").length;
function panel(){
const count=state.visited.size;
return '<div class="eyebrow">CITIZEN #001 · DAY 001 · 08:17</div>'+
'<h1>A perfectly<br>normal day.</h1><p class="lead">Four completely normal places are waiting for you. Visit them in any order. Nothing here requires an explanation.</p>'+
'<div class="map">'+places.map(p=>'<button class="district '+(state.visited.has(p.id)?"done":"")+'" data-cmd="place:'+p.id+'"><span class="district-icon">'+p.icon+'</span><span><strong>'+safe(p.title)+'</strong><small>'+(state.visited.has(p.id)?"VISITED · RETURN ANYTIME":"OPEN FOR BUSINESS")+'</small></span><span>↗</span></button>').join("")+'</div>'+
'<p class="note">Tip: Click things. Ask questions. Or don't. Nobody is recording your curiosity. (That is a joke.)</p>'+
(count>=2?'<div class="choices">'+button("FILE AN OFFICIAL DAY REPORT →","finish","primary")+'</div>':'<p class="note">VISIT AT LEAST TWO LOCATIONS TO FILE YOUR DAY REPORT. '+count+'/2</p>');
}
function placeView(p){
const done=Boolean(state.choices[p.id]);
return '<div class="eyebrow">MAP / '+safe(p.id.toUpperCase())+' · '+(state.visited.has(p.id)?"WELCOME BACK":"WELCOME")+'</div>'+
'<h2>'+safe(p.title)+'</h2><p class="note">'+safe(p.desc)+'</p>'+
'<div class="layout"><div class="world scene-'+p.id+'"><div class="building"></div><span class="figure" aria-hidden="true">'+p.icon+'</span><div class="speech">'+safe(p.welcome)+'</div></div>'+
'<div><div class="eyebrow">INTERACT WITH YOUR SURROUNDINGS</div><div class="objects">'+p.items.map(it=>'<button class="object '+(state.found.has(p.id+"/"+it[0])?"seen":"")+'" data-cmd="inspect:'+p.id+":"+it[0]+'"><span>'+safe(it[1])+'</span><span>'+(state.found.has(p.id+"/"+it[0])?"✓":"＋")+'</span></button>').join("")+'</div><div class="feedback" id="feedback">'+safe(state.feedback||"Everything seems fine. Are you sure you want to look closer?")+'</div></div></div>'+
'<div class="eyebrow" style="margin-top:24px">WHAT DO YOU DO?</div>'+
(done?'<p class="note">You have already made your official decision here. You can still look for details.</p>':'<div class="choices">'+p.actions.map((a,i)=>button(a[0],"choose:"+p.id+":"+i,i===2?"primary":"")).join("")+'</div>')+
'<div class="choices">'+button("← BACK TO CITY MAP","map")+'</div>';
}
function ending(){
let style=questions()>=2&&noticed()>=6?"free":noticed()>=5?"glitch":"loop";
let title=style==="free"?"THE UNWRITTEN CHOICE":style==="glitch"?"SYSTEM ERROR: NOTHING HAPPENED":"A PERFECTLY NORMAL DAY";
let story=style==="free"?"The system offers two options: OBEY and RESTART. But a second voice appears. It asks you what you want. For once, nobody answers for you.":style==="glitch"?"The city freezes for precisely one second. Your final report reads: ANOMALY = 0. Somewhere behind the screen, someone deletes a line of code.":"Congratulations! Tomorrow begins. The coffee is ready. Your name is still Citizen #001. Your calendar insists it is Monday.";
return '<div class="eyebrow">MUNICIPAL HAPPINESS DEPARTMENT / FINAL REPORT</div><h1>'+title+'</h1><div class="ending"><p class="lead">'+story+'</p><p class="note">Places visited: '+state.visited.size+'/4 · Things noticed: '+state.found.size+' · Questions asked: '+questions()+'</p></div><h2>Was that really your choice?</h2><p class="lead">If every option is designed for you, what does freedom mean?</p><p class="note">Inspired by the themes of Free Guy: routine, self-awareness, choice, and what it means to be a person.</p><div class="choices">'+button("RETURN TO THE CITY","map")+button("START ANOTHER PERFECT DAY","reset","primary")+'</div>';
}
function render(){
const n=noticed();status.textContent=n>=5?"STATUS: NOTHING IS WRONG":n>=3?"STATUS: NORMAL ENOUGH":"ALL SYSTEMS NORMAL";info.textContent=n>=7?"MONDAY · 08:18":"MONDAY · 08:17";
main.innerHTML=state.ended?ending():state.selected?placeView(places.find(p=>p.id===state.selected)):panel();
}
function go(cmd){
const parts=cmd.split(":"),type=parts[0];
if(type==="map"){state.selected=null;state.feedback="";state.ended=false}
else if(type==="place"){state.selected=parts[1];state.visited.add(parts[1]);state.feedback=""}
else if(type==="inspect"){const p=places.find(p=>p.id===parts[1]),o=p?.items.find(x=>x[0]===parts[2]);if(o){state.found.add(p.id+"/"+o[0]);state.feedback=o[2]}}
else if(type==="choose"){const p=places.find(p=>p.id===parts[1]),option=p?.actions[Number(parts[2])];if(p&&option&&!state.choices[p.id]){state.choices[p.id]=option[1];state.feedback=option[2];state.history.push(option[2])}}
else if(type==="finish"){if(state.visited.size>=2){state.selected=null;state.ended=true;state.feedback=""}}
else if(type==="reset"){state.visited.clear();state.found.clear();state.choices={};state.selected=null;state.history=[];state.feedback="";state.ended=false}
render();
}
document.addEventListener("click",e=>{const el=e.target.closest("button[data-cmd]");if(el)go(el.dataset.cmd)});
render();
})();