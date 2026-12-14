/* Firebase room adapter for the user-authored REAL CITY world.
 * Preserves the draft's onPeers/onConnection/presence contract without
 * relying on the unavailable Claude room service on GitHub Pages.
 * All sessions share the existing freecity/rooms/<room>/players database.
 */
(() => {
'use strict';
const config=window.FREE_CITY_FIREBASE||{};
const cfg=config.config||{},id=config.room||'classroom-test';
const enabled=typeof firebase!=='undefined'&&!!cfg.apiKey&&!!cfg.databaseURL&&/^[a-z0-9-]{3,32}$/.test(id);
const state=window.REAL_CITY_FIREBASE_STATE={ready:false,connected:false,error:!enabled&&(cfg.apiKey&&cfg.databaseURL)?'Firebase SDK unavailable or room ID invalid':null,room:id,uid:null};
const setError=e=>{state.error=String(e?.code||e?.message||e||'Unknown connection error').slice(0,130);console.warn('REAL CITY Firebase:',state.error)};
const bounded=(v,lo,hi,d=0)=>Number.isFinite(+v)?Math.max(lo,Math.min(hi,+v)):d;
const validLook=a=>Array.isArray(a)&&a.length===3&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<=1&&Number.isInteger(a[1])&&a[1]>=0&&a[1]<=2&&Number.isInteger(a[2])&&a[2]>=0&&a[2]<=2;
const randomId=()=>{try{const x=new Uint8Array(12);crypto.getRandomValues(x);return [...x].map(v=>(v%36).toString(36)).join('')}catch{return Math.random().toString(36).slice(2,14)}};
const session=randomId(),peers=new Map(),conListeners=new Set(),peerListeners=new Set();
let me=null,serverOffset=0,authUid=null,mode='extended',database=null,eventsRef=null,initialized=null;
const escapedSessions=new Map();let sentEscapeEvent=false;
function announceEscape(){
 if(sentEscapeEvent||!eventsRef||!authUid)return;
 sentEscapeEvent=true;
 eventsRef.push().set({uid:authUid,zone:'park',kind:'question',gain:15,
   message:'RC_EXIT:'+session,time:firebase.database.ServerValue.TIMESTAMP})
  .catch(e=>{sentEscapeEvent=false;console.warn('Could not synchronize departure:',e)});
}
const now=()=>Date.now()+serverOffset;
function connection(v){state.connected=!!v;for(const cb of conListeners)try{cb(state.connected)}catch(e){console.error(e)}}
function renderPeers(){
 const list=[{peer:session,sameTab:true,kind:'viewer',presence:null}];
 for(const [key,p]of peers)if(key!==session&&p&&validLook(p.lk)&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.t>now()-45000)
  list.push({peer:key,sameTab:false,kind:'viewer',
   presence:{...p,esc:p.esc?1:(escapedSessions.get(key)===p.uid?1:0)}});
 // The classroom has a soft 30-person visual cap; authentication/security
 // limits must be enforced server-side if this becomes a public event.
 const payload={peers:list.slice(0,30)};
 for(const cb of peerListeners)try{cb(payload)}catch(e){console.error(e)}
}
function isDenied(e){return /permission[-_ ]denied/i.test(String(e?.code||e?.message||e||''))}
function sanitize(p){
 const a={uid:authUid,lk:validLook(p.lk)?p.lk.slice():[0,0,0],
  x:Math.round(bounded(p.x,0,2048)),y:Math.round(bounded(p.y,0,3072)),
  d:Math.round(bounded(p.d,0,3)),
  z:Math.round(bounded(p.z,0,800)),r:bounded(p.r,-200,200),
  k:p.k?1:0,h:Math.round(bounded(p.h,0,3)),
  fe:Math.round(bounded(p.fe,0,3)),pa:p.pa?1:0,
  em:Math.round(bounded(p.em,0,4)),es:Math.round(bounded(p.es,0,2147483647)),
  ph:Math.round(bounded(p.ph,-1,7,-1)),ps:Math.round(bounded(p.ps,0,2147483647))};
 if(p.pu&&/^[a-z0-9-]{1,36}$/.test(String(p.pu.to||''))&&Number.isFinite(+p.pu.dx)&&Number.isFinite(+p.pu.dy))
  a.pu={to:String(p.pu.to),dx:bounded(p.pu.dx,-1,1),dy:bounded(p.pu.dy,-1,1),n:Math.round(bounded(p.pu.n,0,2147483647))};
 // These extra fields are supported by the accompanying updated rules.
 // A fallback below removes them for rooms still using legacy rules.
 a.esc=p.esc?1:0;a.st=Math.round(bounded(p.st,0,7));
 a.ro=p.ro==='work'?'work':'student';
 return a;
}
const basic=p=>({uid:p.uid,lk:p.lk,x:p.x,y:p.y,d:p.d,z:p.z,r:p.r,k:p.k,h:p.h});
const existing=p=>{const q={...p};delete q.esc;delete q.st;delete q.ro;return q};
async function write(p){
 if(!me||!authUid||!state.connected)return;
 const data=sanitize(p);
 if(data.esc)announceEscape();
 const value=mode==='basic'?basic(data):mode==='existing'?existing(data):data;
 try{await me.set({...value,t:firebase.database.ServerValue.TIMESTAMP});state.error=null}
 catch(e){
  if(isDenied(e)&&mode==='extended'){
   mode='existing';try{return await me.set({...existing(data),t:firebase.database.ServerValue.TIMESTAMP})}
   catch(e2){if(!isDenied(e2)){setError(e2);return}mode='basic'}
  }else if(isDenied(e)&&mode==='existing'){mode='basic'}
  else{setError(e);return}
  try{await me.set({...basic(data),t:firebase.database.ServerValue.TIMESTAMP})}catch(e3){setError(e3)}
 }
}
async function use(name){
 if(name!=='room'||!enabled)return null;
 if(initialized)return initialized;
 initialized=(async()=>{
  try{
   if(!firebase.apps.length)firebase.initializeApp(cfg);
   const credential=await firebase.auth().signInAnonymously();
   authUid=credential.user.uid;state.uid=authUid;
   database=firebase.database();
   const base=database.ref('freecity/rooms/'+id),players=base.child('players');
   eventsRef=base.child('events');state.eventsRef=eventsRef;
   // Compatible with already-published rules: synchronize departures through
   // authenticated incident messages even if esc/ro/st are not yet allowed.
   eventsRef.limitToLast(200).on('child_added',snap=>{
    const e=snap.val();if(!e||typeof e.message!=='string'||typeof e.uid!=='string')return;
    const m=/^RC_EXIT:([a-z0-9]{8,20})$/.exec(e.message);
    if(m){escapedSessions.set(m[1],e.uid);renderPeers()}
   },setError);
   me=players.child(session);state.ready=true;
   database.ref('.info/serverTimeOffset').on('value',s=>{serverOffset=Number(s.val())||0});
   players.on('child_added',s=>{peers.set(s.key,s.val());renderPeers()},setError);
   players.on('child_changed',s=>{peers.set(s.key,s.val());renderPeers()},setError);
   players.on('child_removed',s=>{peers.delete(s.key);renderPeers()},setError);
   database.ref('.info/connected').on('value',async snap=>{
    if(!snap.val()){connection(false);return}
    try{
     // In older rules, deleting a non-existent entry may not be authorized.
     try{await me.onDisconnect().remove()}
     catch(e){
      if(!isDenied(e))throw e;
      const placeholder={uid:authUid,lk:[0,0,0],x:0,y:0,d:0,t:firebase.database.ServerValue.TIMESTAMP};
      await me.set(placeholder);await me.onDisconnect().remove();await me.remove();
     }
     state.error=null;connection(true)
    }catch(e){setError(e);connection(false)}
   });
   addEventListener('pagehide',()=>{if(me)me.remove().catch(()=>{})});
   setInterval(()=>{for(const [key,p]of peers)if(key!==session&&(!p||p.t<now()-45000))peers.delete(key);renderPeers()},5000);
   return{
    onConnection:(cb,err)=>{if(typeof cb==='function'){conListeners.add(cb);cb(state.connected)}},
    onPeers:(cb,err)=>{if(typeof cb==='function'){peerListeners.add(cb);renderPeers()}},
    presence:p=>write(p)
   };
  }catch(e){setError(e);state.ready=false;connection(false);return null}
 })();
 return initialized;
}
window.REAL_CITY_ROOM_BRIDGE={use};
})();
