/* REAL CITY phone onboarding: nonblocking device help, bilingual labels.
 * Uses the current game's controls; it never creates a second game world. */
(()=>{
 'use strict';
 const help=document.getElementById('touchHelp'),toggle=document.getElementById('touchHelpToggle'),
       close=document.getElementById('touchHelpClose'),hud=document.getElementById('hud'),
       scene=document.getElementById('scn');
 if(!help||!toggle||!close||!hud||!scene)return;
 const coarse=()=>matchMedia('(pointer:coarse)').matches;
 const key='realcity-touch-guide-20261214';
 const lang=()=>{try{return localStorage.getItem('realcity-lang')==='en'?'en':'zh'}catch{return 'zh'}};
 const strings={
  zh:{title:'手機操作指南',move:'左下角搖桿移動角色，也能點擊地面前進。',action:'走到建築門口，朝入口方向移動。室內可點擊或拖曽物件；不一定要照著日程走。',rotate:'直向和橫向都能玩；橫向看得到更寬的城市。',done:'開始探索',open:'手機操作說明'},
  en:{title:'Mobile controls',move:'Use the bottom-left joystick or tap the ground to move.',action:'Walk toward a building doorway to enter. Tap or drag objects indoors. You do not have to follow the schedule.',rotate:'Portrait and landscape both work. Landscape shows more of the city.',done:'Start exploring',open:'Mobile controls'}
 };
 const render=()=>{
  const t=strings[lang()];
  document.getElementById('touchHelpTitle').textContent=t.title;
  document.getElementById('touchHelpMove').textContent=t.move;
  document.getElementById('touchHelpAction').textContent=t.action;
  document.getElementById('touchHelpRotate').textContent=t.rotate;
  close.textContent=t.done;toggle.setAttribute('aria-label',t.open);
 };
 const setOpen=open=>{
  if(open&&(!coarse()||hud.hidden||!scene.hidden))return;
  render();help.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
 };
 const seen=()=>{try{return sessionStorage.getItem(key)==='1'}catch{return false}};
 const remember=()=>{try{sessionStorage.setItem(key,'1')}catch{}};
 const maybeFirst=()=>{
  if(!coarse()||hud.hidden||!scene.hidden){if(!help.hidden)setOpen(false);return}
  if(!seen()){remember();setOpen(true)}
 };
 toggle.addEventListener('click',()=>{
  if(help.hidden)setOpen(true);
  else setOpen(false);
 });
 close.addEventListener('click',()=>setOpen(false));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!help.hidden)setOpen(false)});
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-lang]'))queueMicrotask(render)});
 const observer=new MutationObserver(maybeFirst);
 observer.observe(hud,{attributes:true,attributeFilter:['hidden']});
 observer.observe(scene,{attributes:true,attributeFilter:['hidden']});
 render();maybeFirst();
})();
