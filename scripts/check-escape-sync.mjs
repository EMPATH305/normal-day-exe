import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const code=readFileSync(new URL('../free-city/firebase-room-adapter.js',import.meta.url),'utf8');
const playerWrites=[],eventWrites=[],eventCallbacks=[],seen=[];
let eventNo=0;
const at=()=>Date.now();
function ref(path){
 return {
  child(k){return ref(path+'/'+k)},
  push(){return ref(path+'/evt'+(++eventNo))},
  limitToLast(){return this},
  on(event,cb){
   if(path==='.info/serverTimeOffset'&&event==='value')cb({val:()=>0});
   if(path==='.info/connected'&&event==='value')queueMicrotask(()=>cb({val:()=>true}));
   if(path.endsWith('/events')&&event==='child_added')eventCallbacks.push(cb);
  },
  onDisconnect(){return {remove:async()=>{}}},
  async remove(){},
  async set(value){
   if(path.includes('/events/evt')){
    eventWrites.push(value);
    for(const cb of eventCallbacks)cb({val:()=>({...value,time:at()})});
    return;
   }
   if(path.includes('/players/')){
    playerWrites.push(value);
    // Simulate published draft 2 rules (pid/eg/ec still denied).
    if(value.pid||value.eg!==undefined||value.ec)throw {code:'PERMISSION_DENIED'};
   }
  }
 };
}
const firebase={
 apps:[],initializeApp(c){this.apps.push(c)},
 auth:()=>({signInAnonymously:async()=>({user:{uid:'test-anonymous-user'}})}),
 database:()=>({ref}),
};
firebase.database.ServerValue={TIMESTAMP:Date.now()};
const win={
 FREE_CITY_FIREBASE:{config:{apiKey:'test-key',databaseURL:'https://example.invalid'},room:'classroom-test'},
 dispatchEvent(evt){seen.push({type:evt.type,detail:evt.detail})}
};
class FakeCustomEvent{constructor(type,args){this.type=type;this.detail=args.detail}}
const context={window:win,firebase,CustomEvent:FakeCustomEvent,console,
 addEventListener(){},setInterval(){return 0},queueMicrotask,Date,Math};
runInNewContext(code,context,{filename:'firebase-room-adapter.js'});
const room=await win.REAL_CITY_ROOM_BRIDGE.use('room');
for(let i=0;i<8;i++)await Promise.resolve();
assert(room,'Adapter did not initialize');
assert.equal(win.REAL_CITY_FIREBASE_STATE.connected,true,'Should connect after onDisconnect is registered');
const pid='player1234';
const p={lk:[1,0,2],x:100,y:200,d:1,ro:'stu',st:1,
 pid,eg:0,ec:[],esc:0,pp:1,tl:4};
await room.presence(p);
assert.equal(win.REAL_CITY_FIREBASE_STATE.mode,'compatible','Must fall back one level from draft 3 to draft 2 rules');
assert(playerWrites.some(v=>v.pid),'Must try full newly authorized presence first');
assert(playerWrites.some(v=>v.uid==='test-anonymous-user'&&v.pp===1&&v.tl===4&&!v.pid),'Legacy fallback must retain previous effects');
await room.presence({...p,esc:1,ec:[[pid,at()]]});
assert(eventWrites.some(e=>e.message==='RC_LEAVE:0:'+pid),'Departure must persist in shared event stream');
assert(seen.some(x=>x.type==='realcity:esc-sync'&&x.detail.ec.some(q=>q[0]===pid)),'Departure replay did not reach the game');
const generation=Date.now();
await room.presence({...p,esc:0,eg:generation,ec:[]});
assert(eventWrites.some(e=>e.message==='RC_RESET:'+generation),'New classroom demonstration did not publish an epoch reset');
assert(seen.some(x=>x.detail.eg===generation&&x.detail.ec.length===0),'Shared reset was not broadcast');
assert(playerWrites.every(v=>v.uid==='test-anonymous-user'),'Room must never write unauthenticated presence');
console.log('PASS: anonymous Firebase room, compatible presence fallback, persistent departure and shared reset replay.');
