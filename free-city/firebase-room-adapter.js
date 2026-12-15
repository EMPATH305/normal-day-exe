/* Firebase room adapter for the user-authored REAL CITY world.
 * Preserves the draft's onPeers/onConnection/presence contract without
 * relying on the unavailable Claude room service on GitHub Pages.
 * All sessions share the existing freecity/rooms/<room>/players database.
 */
(() => {
'use strict';
const config=window.FREE_CITY_FIREBASE||{};
const observer=typeof location!=='undefined'&&new URLSearchParams(location.search).get('view')==='observer';
const cfg=config.config||{},id=config.room||'classroom-test';
const enabled=typeof firebase!=='undefined'&&!!cfg.apiKey&&!!cfg.databaseURL&&/^[a-z0-9-]{3,32}$/.test(id);
const state=window.REAL_CITY_FIREBASE_STATE={ready:false,connected:false,error:!enabled&&(cfg.apiKey&&cfg.databaseURL)?'Firebase SDK unavailable or room ID invalid':null,room:id,uid:null,mode:'extended'};
const setError=e=>{state.error=String(e?.code||e?.message||e||'Unknown connection error').slice(0,130);console.warn('REAL CITY Firebase:',state.error)};
const bounded=(v,lo,hi,d=0)=>Number.isFinite(+v)?Math.max(lo,Math.min(hi,+v)):d;
const validLook=a=>Array.isArray(a)&&a.length===3&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<=1&&Number.isInteger(a[1])&&a[1]>=0&&a[1]<=2&&Number.isInteger(a[2])&&a[2]>=0&&a[2]<=2;
const randomId=()=>{try{const x=new Uint8Array(12);crypto.getRandomValues(x);return [...x].map(v=>(v%36).toString(36)).join('')}catch{return Math.random().toString(36).slice(2,14)}};
const session=randomId(),peers=new Map(),conListeners=new Set(),peerListeners=new Set();
let me=null,serverOffset=0,authUid=null,mode='extended',database=null,eventsRef=null,initialized=null;
const escapeLedger=new Map();let eventEpoch=0,lastPublishedGen=-1,lastPublishedLeave='';
function emitEscape(detail){
 if(typeof window.dispatchEvent==='function'&&typeof CustomEvent==='function')
   window.dispatchEvent(new CustomEvent('realcity:esc-sync',{detail}));
}
function relayEscape(event){
 const message=event?.message;if(typeof message!=='string'||typeof event.uid!=='string')return;
 const reset=/^RC_RESET:([0-9]{1,13})$/.exec(message);
 if(reset){const gen=Number(reset[1]);if(gen>eventEpoch&&gen<=Date.now()+600000){
   eventEpoch=gen;escapeLedger.clear();emitEscape({eg:gen,ec:[]});
 }return}
 const departed=/^RC_LEAVE:([0-9]{1,13}):([a-z0-9]{6,12})$/.exec(message);
 if(!departed)return;
 const gen=Number(departed[1]),pid=departed[2],at=Number(event.time);
 if(!Number.isSafeInteger(gen)||gen<eventEpoch||gen>Date.now()+600000||!Number.isFinite(at)||at<Date.now()-10800000||at>Date.now()+600000)return;
 if(gen>eventEpoch){eventEpoch=gen;escapeLedger.clear()}
 if((escapeLedger.get(pid)||0)<at)escapeLedger.set(pid,at);
 emitEscape({eg:eventEpoch,ec:[...escapeLedger].slice(-30)});
}
function publishRecord(message,kind='question'){
 if(!eventsRef||!authUid||!state.connected)return;
 eventsRef.push().set({uid:authUid,zone:'park',kind,gain:kind==='question'?15:10,
   message,time:firebase.database.ServerValue.TIMESTAMP}).catch(err=>console.warn('REAL CITY shared ledger:',err));
}
function announceLedger(p){
 const gen=Number.isSafeInteger(p.eg)&&p.eg>=0&&p.eg<=Date.now()+600000?p.eg:0;
 if(gen>0&&gen!==lastPublishedGen){
   lastPublishedGen=gen;publishRecord('RC_RESET:'+gen,'odd');
 }
 if(p.esc&&typeof p.pid==='string'&&/^[a-z0-9]{6,12}$/.test(p.pid)){
   const key=gen+':'+p.pid;
   if(key!==lastPublishedLeave){lastPublishedLeave=key;publishRecord('RC_LEAVE:'+key)}
 }
}
const escapedSessions=new Map(),knownStatus=new Map();let sentEscapeEvent=false,lastAnnouncedStatus='';
function announceStatus(p){
 if(!eventsRef||!authUid||!(p.ro==='stu'||p.ro==='work'))return;
 const role=p.ro,st=Math.round(bounded(p.st,0,7)),sc=typeof p.sc==='string'&&/^[a-z]{1,12}$/.test(p.sc)?p.sc:'-';
 const status=role+':'+st+':'+sc;
 if(lastAnnouncedStatus===status)return;
 lastAnnouncedStatus=status;
 eventsRef.push().set({uid:authUid,zone:'park',kind:'odd',gain:10,
   message:'RC_STATE:'+session+':'+status,time:firebase.database.ServerValue.TIMESTAMP})
  .catch(e=>{if(lastAnnouncedStatus===status)lastAnnouncedStatus='';console.warn('Could not synchronize role/stage:',e)});
}
function announceEscape(){
 if(sentEscapeEvent||!eventsRef||!authUid)return;
 sentEscapeEvent=true;
 eventsRef.push().set({uid:authUid,zone:'park',kind:'question',gain:15,
   message:'RC_EXIT:'+session,time:firebase.database.ServerValue.TIMESTAMP})
  .catch(e=>{sentEscapeEvent=false;console.warn('Could not synchronize departure:',e)});
}
const now=()=>Date.now()+serverOffset;
function connection(v){state.connected=!!v;for(const cb of conListeners)try{cb(state.connected)}catch(e){console.error(e)}}
let peerFlush=null;
function queuePeers(){if(peerFlush!==null)return;peerFlush=setTimeout(()=>{peerFlush=null;renderPeers()},50)}
function renderPeers(){
 const list=[{peer:session,sameTab:true,kind:'viewer',presence:null}];
 for(const [key,p]of peers)if(key!==session&&p&&validLook(p.lk)&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.t>now()-45000)
  list.push({peer:key,sameTab:false,kind:'viewer',
   presence:{
    ...p,
    ro:(p.ro==='stu'||p.ro==='work')?p.ro:(knownStatus.get(key)?.uid===p.uid?knownStatus.get(key).ro:''),
    st:Number.isInteger(p.st)?p.st:(knownStatus.get(key)?.uid===p.uid?knownStatus.get(key).st:0),
    sc:(typeof p.sc==='string'&&p.sc)?p.sc:(knownStatus.get(key)?.uid===p.uid?knownStatus.get(key).sc:''),
    esc:p.esc?1:(escapedSessions.get(key)===p.uid?1:0)
   }});
 // The classroom has a soft 30-person visual cap; authentication/security
 // limits must be enforced server-side if this becomes a public event.
 const payload={peers:list.slice(0,observer?31:30)};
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
  pp:Math.round(bounded(p.pp,0,3)),tl:Math.round(bounded(p.tl,-1,13,-1)),
  em:Math.round(bounded(p.em,0,4)),es:Math.round(bounded(p.es,0,2147483647)),
  ph:Math.round(bounded(p.ph,-1,7,-1)),ps:Math.round(bounded(p.ps,0,2147483647))};
 if(p.pu&&/^[a-z0-9-]{1,36}$/.test(String(p.pu.to||''))&&Number.isFinite(+p.pu.dx)&&Number.isFinite(+p.pu.dy))
  a.pu={to:String(p.pu.to),dx:bounded(p.pu.dx,-1,1),dy:bounded(p.pu.dy,-1,1),n:Math.round(bounded(p.pu.n,0,2147483647))};
 // These extra fields are supported by the accompanying updated rules.
 // A fallback below removes them for rooms still using legacy rules.
 a.esc=p.esc?1:0;a.st=Math.round(bounded(p.st,0,7));
 if(p.ro==='stu'||p.ro==='work')a.ro=p.ro;
 if(p.np&&Number.isInteger(p.np.i)&&Number.isFinite(p.np.dx)&&Number.isFinite(p.np.dy))
   a.np={i:Math.round(bounded(p.np.i,0,199)),n:Math.round(bounded(p.np.n,0,2147483647)),
     dx:bounded(p.np.dx,-1,1),dy:bounded(p.np.dy,-1,1),s:Math.round(bounded(p.np.s,0,110))};
 a.rg=Math.round(bounded(p.rg,0,3));
 if(p.fx&&Number.isFinite(p.fx.x)&&Number.isFinite(p.fx.y))
   a.fx={n:Math.round(bounded(p.fx.n,0,2147483647)),x:Math.round(bounded(p.fx.x,0,2048)),
     y:Math.round(bounded(p.fx.y,0,3072)),d:Math.round(bounded(p.fx.d,0,3))};
 if(Array.isArray(p.gp)&&p.gp.length)a.gp=p.gp.filter(v=>typeof v==='string'&&/^[-0-9.]{1,39}$/.test(v)).slice(0,6);
 if(typeof p.sc==='string'&&/^[a-z]{0,12}$/.test(p.sc))a.sc=p.sc;
 if(typeof p.pid==='string'&&/^[a-z0-9]{6,12}$/.test(p.pid))a.pid=p.pid;
 a.eg=Math.round(bounded(p.eg,0,Date.now()+600000));
 if(Array.isArray(p.ec)){
   const entries=p.ec.filter(x=>Array.isArray(x)&&x.length===2&&typeof x[0]==='string'
     &&/^[a-z0-9]{6,12}$/.test(x[0])&&Number.isSafeInteger(x[1])
     &&x[1]>=Date.now()-10800000&&x[1]<=Date.now()+600000).slice(0,30);
   if(entries.length)a.ec=entries;
 }
 return a;
}
const basic=p=>({uid:p.uid,lk:p.lk,x:p.x,y:p.y,d:p.d,z:p.z,r:p.r,k:p.k,h:p.h});
const compatible=p=>{const q={...p};for(const k of ['pid','eg','ec'])delete q[k];return q};
const existing=p=>{const q=compatible(p);for(const k of ['esc','st','ro','np','rg','fx','gp','sc','pp','tl'])delete q[k];return q};
let writing=false,pending=null,latest=null;
async function write(p){
 if(observer)return;
 latest=p;
 if(!me||!authUid||!state.connected)return;
 // Publish discrete status/departure records even when movement writes are coalesced.
 announceStatus(p);if(p.esc)announceEscape();announceLedger(p);
 pending=p;if(writing)return;
 writing=true;
 try{while(pending&&state.connected){const next=pending;pending=null;await writeSnapshot(next)}}finally{writing=false}
}
async function writeSnapshot(p){
 if(!me||!authUid||!state.connected)return;
 const data=sanitize(p);
 const candidates=[['extended',data],['compatible',compatible(data)],['existing',existing(data)],['basic',basic(data)]];
 const start=Math.max(0,candidates.findIndex(([name])=>name===mode));
 for(let i=start;i<candidates.length;i++){
   const [name,shape]=candidates[i];
   try{await me.set({...shape,t:firebase.database.ServerValue.TIMESTAMP});
     mode=name;state.mode=name;state.error=null;return;
   }catch(e){
     if(!isDenied(e)||i===candidates.length-1){setError(e);return}
   }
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
    const st=/^RC_STATE:([a-z0-9]{8,20}):(stu|work):([0-7]):([a-z]{1,12}|-)$/.exec(e.message);
    if(st){knownStatus.set(st[1],{uid:e.uid,ro:st[2],st:Number(st[3]),sc:st[4]==='-'?'':st[4]});renderPeers()}
    relayEscape(e);
   },setError);
   me=players.child(session);state.ready=true;
   database.ref('.info/serverTimeOffset').on('value',s=>{serverOffset=Number(s.val())||0});
   players.on('child_added',s=>{if(s.key!==session){peers.set(s.key,s.val());queuePeers()}},setError);
   players.on('child_changed',s=>{if(s.key!==session){peers.set(s.key,s.val());queuePeers()}},setError);
   players.on('child_removed',s=>{if(s.key!==session){peers.delete(s.key);queuePeers()}},setError);
   database.ref('.info/connected').on('value',async snap=>{
    if(!snap.val()){connection(false);return}
    if(observer){connection(true);return}
    try{
     // In older rules, deleting a non-existent entry may not be authorized.
     try{await me.onDisconnect().remove()}
     catch(e){
      if(!isDenied(e))throw e;
      const placeholder={uid:authUid,lk:[0,0,0],x:0,y:0,d:0,t:firebase.database.ServerValue.TIMESTAMP};
      await me.set(placeholder);await me.onDisconnect().remove();await me.remove();
     }
     mode='extended';state.mode=mode;state.error=null;connection(true);if(latest)write(latest)
    }catch(e){setError(e);connection(false)}
   });
   // Heartbeat maintains stationary presence and retries the most recent state.
   setInterval(()=>{if(latest&&state.connected&&!writing)write(latest)},15000);
   addEventListener('pagehide',()=>{if(!observer&&me)me.remove().catch(()=>{})});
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
