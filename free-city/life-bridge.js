/* REAL CITY's first-person day is a scene layer INSIDE the Firebase-enabled Free City.
 * One avatar, one shared city, persistent personal narrative, no second game selection.
 * The iframe is unloaded when closed so a second animation engine never runs behind the city.
 */
(() => {
'use strict';
const $ = id=>document.getElementById(id);
const overlay=$('lifeOverlay'),frame=$('lifeFrame'),openButton=$('lifeOpen'),closeButton=$('lifeClose');
if(!overlay||!frame||!openButton||!closeButton)return;
const appOrigin=location.origin;
const allowedScenes=new Set(['dorm','breakfast','classroom','market','work','evening','other','campus','rest']);
const destination={cafe:'breakfast',bank:'market',park:'campus',beach:'rest'};
const events={
 breakfast:{zone:'cafe',kind:'question',gain:15,message:'A diner quietly rewrote a preprinted breakfast order.'},
 classroom:{zone:'park',kind:'question',gain:15,message:'An approved textbook was found with its pages missing.'},
 market:{zone:'bank',kind:'odd',gain:10,message:'A convenience-store appliance briefly contained an impossible space.'},
 work:{zone:'park',kind:'question',gain:15,message:'A worker washed the job title from their name badge.'}
};
let visible=false,nextScene=null,previousFocus=null;
const pending=[];
function publish(){
 const cloud=window.FreeCityOnline;
 if(!cloud?.ready||!cloud?.uid||!cloud?.eventsRef)return;
 while(pending.length){
   const item=pending.shift();
   cloud.eventsRef.push().set({...item,uid:cloud.uid,time:firebase.database.ServerValue.TIMESTAMP})
      .catch(e=>console.warn('Life event could not be shared in the city:',e));
 }
}
function open(scene){
 if(visible)return;
 visible=true;
 previousFocus=document.activeElement;
 nextScene=allowedScenes.has(scene)?scene:null;
 overlay.hidden=false;
 window.FreeCityBridge?.pause(true);
 // Keep Firebase presence running; only the local avatar's movement is paused.
 frame.onload=()=>{
   if(nextScene){
     frame.contentWindow?.postMessage({source:'free-city-life',type:'visit',scene:nextScene},appOrigin);
     nextScene=null;
   }
 };
 frame.src='life/?embedded=1';
 closeButton.focus({preventScroll:true});
}
function close(){
 if(!visible)return;
 visible=false;
 overlay.hidden=true;
 frame.onload=null;
 frame.src='about:blank';
 window.FreeCityBridge?.pause(false);
 previousFocus?.focus?.({preventScroll:true});
}
window.FreeCityLife={open,close,openAt:zone=>open(destination[zone]||'dorm'),isOpen:()=>visible};
openButton.addEventListener('click',()=>open());
closeButton.addEventListener('click',close);
addEventListener('message',event=>{
 if(event.origin!==appOrigin||event.source!==frame.contentWindow)return;
 const data=event.data;
 if(data?.source!=='real-city-life')return;
 if(data.type==='discovery'&&Object.prototype.hasOwnProperty.call(events,data.flag)){
   pending.push(events[data.flag]);publish();
 }
 if(data.type==='return-to-city')close();
});
addEventListener('freecity:auth-ready',publish);
addEventListener('freecity:entered',()=>{
 let seen=false;
 try{seen=sessionStorage.getItem('realcity-intro-this-tab')==='1';sessionStorage.setItem('realcity-intro-this-tab','1')}catch{}
 if(!seen)setTimeout(()=>open(),180);
});
addEventListener('keydown',event=>{
 if(!visible&&event.code==='KeyL'&&event.altKey){event.preventDefault();open()}
 if(visible&&event.key==='Escape'&&event.target===closeButton)close();
});
})();
