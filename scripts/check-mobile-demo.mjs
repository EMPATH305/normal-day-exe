import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const src=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const game=src('free-city/real-city-draft-game.js');
const html=src('free-city/index.html');
const css=src('free-city/mobile-polish.css');
const help=src('free-city/mobile-polish.js');

assert(!html.includes('user-scalable=no'),'Phone zoom should not be disabled');
assert(html.includes('viewport-fit=cover'),'iOS safe areas should be recognized');
assert(html.includes('src="mobile-polish.js"')&&html.includes('href="mobile-polish.css"'),'Mobile assets must be loaded in the active game');
assert(html.indexOf('src="mobile-polish.js"')>html.indexOf('src="real-city-draft-game.js"'),'Mobile guidance must load after the game engine');
assert(css.includes('#rotov{display:none!important}'),'The portrait rotation wall must never block play');
assert(css.includes('orientation:portrait')&&css.includes('orientation:landscape'),'Phone needs both responsive orientations');
assert(css.includes('#scn #sdlg')&&css.includes('#scn #sinv')&&css.includes('#scn #scv'),'Scene image, dialogue and inventory must all be responsive');
assert(css.includes('height:100dvh'),'Use mobile browser dynamic viewport units');
assert(html.includes('id="touchHelpToggle"')&&html.includes('id="touchHelp"')&&html.includes('id="touchHelpClose"'),'Touch guidance controls not found');
assert(!html.includes('<iframe'),'Mobile still uses the same multiplayer city');

const match=game.match(/const outdoorSeaBand=y=>[^;]+;/);
assert(match,'Outdoor-only sea mask not found');
const sea=new Function('SEA_Y','SEA_MAX',match[0]+'return outdoorSeaBand;')(42*32,44*32-6);
assert.equal(sea(42*32+20),true,'Outdoor swimmer must retain water');
assert.equal(sea(42*32-20),false,'Grass and beach must remain dry');
assert.equal(sea((44+4)*32+200),false,'THE OTHER SIDE interior must never have seawater');
assert.equal(sea(44*32),false,'Off-map interior boundary must remain dry');
assert(game.includes('!r.esc&&outdoorSeaBand(r.y))wade(r.x,r.y)'),'Remote players must be filtered before water rendering');
assert(game.includes('me.room<0&&outdoorSeaBand(me.y))wade(me.x,me.y)'),'Local player must be outdoors for water rendering');
assert(game.includes('seaT<=0||!inWorld||me.room>=0||sceneOpen'),'Underwater camera effect must not render in interiors');
assert(game.includes("const phone=matchMedia('(pointer:coarse)').matches"),'Phone HUD must use compact online status');
new Function(game);new Function(help);

const registry={},observe=[],docEvents={};
function element(id,hidden=true){
 const listeners={};return registry[id]={id,hidden,textContent:'',attributes:{},listeners,
  addEventListener(k,fn){listeners[k]=fn},
  setAttribute(k,v){this.attributes[k]=v}};
}
for(const id of ['touchHelp','touchHelpToggle','touchHelpClose','hud','scn',
  'touchHelpTitle','touchHelpMove','touchHelpAction','touchHelpRotate'])element(id);
registry.hud.hidden=true;registry.scn.hidden=true;registry.touchHelp.hidden=true;
const store=new Map(),prefs=new Map([['realcity-lang','zh']]);
const doc={getElementById:id=>registry[id],
  addEventListener(k,cb){docEvents[k]=cb}};
class FakeObserver{constructor(cb){observe.push(cb)}observe(){}}
const context={document:doc,MutationObserver:FakeObserver,matchMedia:()=>({matches:true}),
 sessionStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
 localStorage:{getItem:k=>prefs.get(k)},queueMicrotask,console};
runInNewContext(help,context);
const changed=()=>{for(const cb of observe)cb()};
assert.equal(registry.touchHelp.hidden,true,'Help must not obscure character creation');
registry.hud.hidden=false;changed();
assert.equal(registry.touchHelp.hidden,false,'First mobile entry must explain touch controls');
assert.match(registry.touchHelpMove.textContent,/搖桿/,'Chinese controls should be legible');
registry.touchHelpClose.listeners.click();
assert.equal(registry.touchHelp.hidden,true,'Help must be dismissible');
assert.equal(store.get('realcity-touch-guide-20261214'),'1','The guide should not block repeat entry');
prefs.set('realcity-lang','en');
registry.touchHelpToggle.listeners.click();
assert.equal(registry.touchHelp.hidden,false,'Help can be reopened');
assert.match(registry.touchHelpMove.textContent,/joystick/,'English controls must work');
registry.scn.hidden=false;changed();
assert.equal(registry.touchHelp.hidden,true,'Help must close on entry into a scene');
console.log('PASS: outdoor-only remote water, no portrait blocker, landscape UI, safe-area CSS and bilingual mobile help.');
