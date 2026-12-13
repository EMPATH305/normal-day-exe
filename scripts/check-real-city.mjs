import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=src('real-city/index.html'),art=src('real-city/art.js'),game=src('real-city/game.js'),css=src('real-city/style.css');
new Function(art);
new Function(game);
assert(html.includes('src="art.js"')&&html.includes('src="game.js"'),'Missing first-person scene or gameplay assets.');
assert(html.includes('id="sceneSvg"')&&html.includes('id="interaction"'),'First-person scene/interaction UI missing.');
assert(css.includes('touch-action:none'),'Touch input style missing.');
for(const id of ['dorm','breakfast','classroom','market','work','evening','other']){
  assert(game.includes(id),'Narrative chapter absent: '+id);
  assert(art.includes(id),'Environment absent: '+id);
}
for(const name of ['scratchCanvas','textbook','portal','washBadge','nextDay','renderPhone','computer','residents']){
  assert(game.includes('function '+name+'('),'Story interaction missing: '+name);
}
assert(!html.includes('firebase-config.js'),'REAL CITY must stay independent of the live Firebase city.');
const original=src('free-city/index.html');
assert(original.includes('signInAnonymously()'),'Do not overwrite the original multiplayer game.');
assert(src('index.html').includes('href="real-city/"'),'Main page has no REAL CITY link.');
console.log('PASS: REAL CITY scene files, story mechanics, JS syntax, touch support and existing Firebase game preserved.');
