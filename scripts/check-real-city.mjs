import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const main=src('index.html'),redirect=src('real-city/index.html');
const pixel=src('free-city/index.html'),dialog=src('free-city/story.js');
const bridge=src('free-city/life-bridge.js'),bridgeCss=src('free-city/life-bridge.css');
const html=src('free-city/life/index.html');
const art=src('free-city/life/art.js'),game=src('free-city/life/game.js'),css=src('free-city/life/style.css');
new Function(art);new Function(game);new Function(bridge);new Function(dialog);
assert(main.includes('location.replace("free-city/")'),'Homepage should launch the unified game.');
assert(redirect.includes('location.replace("../free-city/")'),'Old REAL CITY URL must enter unified game.');
assert(pixel.includes('signInAnonymously()'),'Firebase multiplayer overwritten.');
assert(pixel.includes('src="firebase-config.js"'),'Firebase config must load.');
assert(pixel.includes('id="lifeOpen"')&&pixel.includes('id="lifeOverlay"'),'First-person in-game layer missing.');
assert(pixel.includes('src="life-bridge.js"')&&pixel.includes('href="life-bridge.css"'),'Bridge assets missing.');
assert(pixel.includes("new Event('freecity:entered')"),'Character creation must open the life narrative.');
assert(dialog.includes("window.FreeCityLife?.openAt(zone)"),'City locations no longer open first-person scenes.');
assert(bridge.includes("frame.src='life/?embedded=1'"),'First-person layer no longer integrated in city.');
assert(bridge.includes('eventsRef.push().set'),'Life decisions no longer contribute to shared city.');
assert(bridge.includes("window.FreeCityBridge?.pause(true)"),'Avatar movement must pause during narrative scenes.');
assert(bridge.includes("frame.src='about:blank'"),'Narrative engine must unload after returning to city.');
assert(bridgeCss.includes('#lifeOverlay'),'Full-screen layer CSS missing.');
assert(html.includes('src="art.js"')&&html.includes('src="game.js"'),'First-person assets missing.');
assert(html.includes('id="sceneSvg"')&&html.includes('id="interaction"'),'Object interaction UI missing.');
assert(css.includes('touch-action:none'),'Touch gestures no longer supported.');
for(const id of ['dorm','breakfast','classroom','market','work','evening','other','campus','rest']){
 assert(game.includes(id),'Story chapter absent: '+id);assert(art.includes(id),'Scene art absent: '+id);
}
for(const fn of ['scratchCanvas','textbook','portal','washBadge','nextDay','renderPhone','computer','residents']){
 assert(game.includes('function '+fn+'('),'Story mechanic missing: '+fn);
}
assert(game.includes("window.parent.postMessage({source:'real-city-life'"),'Narrative event bridge missing.');
assert(game.includes("event.data?.source==='free-city-life'"),'City-to-scene navigation bridge missing.');
console.log('PASS: one unified REAL CITY entrance, first-person narrative, full pixel multiplayer, hidden puzzles and shared discoveries.');
