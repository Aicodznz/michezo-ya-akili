// Vipimo vya ubora vya Michezo ya Akili (validate, simulate, playtest).
// Endesha: npm install && npm test   (au: node run.js ../public/index.html)
const {JSDOM}=require('jsdom');const fs=require('fs');const path=require('path');
const FILE=process.argv[2]||path.join(__dirname,'..','public','index.html');
const html=fs.readFileSync(FILE,'utf8');
const GAMES=JSON.parse(html.match(/var GAMES=(\{[\s\S]*?\});\n\(function/)[1].replace(/<\\\//g,'</'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const results=[];
function rec(name,ok,info){results.push([name,ok]);console.log((ok?'PASS ':'FAIL ')+name+(info?'  '+info:''))}
function boot(g,extra){const errors=[],msgs=[];const dom=new JSDOM(GAMES[g],{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){
  w.__hub=Object.assign({g,hints:9999,coins:0,sound:false,vol:.5,vib:false,theme:'auto',skinE:'🚐',daily:0,relax:0,fast:1,prog:{max:1,stars:{}}},extra||{});w.H={use(){return true},win(){},cue(){},msg:''};
  w.addEventListener('error',e=>errors.push(e.message));w.addEventListener('message',e=>{if(e.data&&e.data.t)msgs.push(e.data)});
  const noop=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:()=>noop,set:()=>true});w.requestAnimationFrame=()=>0}});
 return{dom,errors,msgs}}
async function playthrough(g,sel,n){const {dom,errors,msgs}=boot(g);const d=dom.window.document;await sleep(120);let won=0;
 for(let lv=0;lv<n;lv++){const before=msgs.filter(m=>m.t==='win').length;
  for(let i=0;i<300&&msgs.filter(m=>m.t==='win').length===before;i++){
   if(g==='bao'&&dom.window.__bao.st().busy){await sleep(3);continue}
   d.getElementById('hn').click();const t=d.querySelector(sel);if(!t){await sleep(g==='bao'?20:700);if(msgs.filter(m=>m.t==='win').length===before&&g!=='bao')break;continue}t.click();await sleep(g==='bao'?6:1)}
  if(msgs.filter(m=>m.t==='win').length===before)break;won++;await sleep(g==='bao'?30:650);const nl=d.getElementById('nl');if(!nl)break;nl.click();await sleep(30)}
 rec('playthrough '+g+' ('+n+' ngazi)',won===n&&!errors.length,'zimekamilika: '+won+'/'+n+(errors.length?' makosa: '+errors[0]:''));dom.window.close()}
async function mbioSim(){const get=async(level,strat)=>{const {dom}=boot('mbio',{daily:level});const w=dom.window,d=w.document;await sleep(40);d.getElementById('go').click();
  const key=k=>w.dispatchEvent(new w.KeyboardEvent('keydown',{key:k}));let t=0,last=-9,seed=level*13,rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},n=0;
  while(w.__mbio.st().state==='run'&&n++<60*180){const S=w.__mbio.st();t+=1/60;
   if(strat==='ref'&&t-last>=.12){const rows={};S.obs.forEach(o=>{if(o.y<492){const k=Math.round(o.y/4);(rows[k]=rows[k]||{y:o.y,l:[0,0,0]}).l[o.l]=1}});const rs=Object.keys(rows).map(k=>rows[k]).sort((a,b)=>b.y-a.y);
    if(rs.length){const r1=rs[0],r2=rs[1];let c=[0,1,2].filter(l=>!r1.l[l]);if(r2){const c2=c.filter(l=>[l-1,l,l+1].some(m=>m>=0&&m<3&&!r2.l[m]));if(c2.length)c=c2}
     if(c.length&&c.indexOf(S.lane)<0&&r1.y>150){c.sort((a,b)=>Math.abs(a-S.lane)-Math.abs(b-S.lane));const dl=c[0]>S.lane?1:-1;if(!(r1.l[S.lane+dl]&&r1.y>380)){key(dl<0?'ArrowLeft':'ArrowRight');last=t}}}}
   if(strat==='weak'&&t-last>=.7){key(rnd()<.5?'ArrowLeft':'ArrowRight');last=t}
   w.__mbio.step(1/60)}
  const r=w.__mbio.st();dom.window.close();return r};
 for(const L of [1,10,30,60]){const a=await get(L,'ref'),b=await get(L,'weak'),c=await get(L,'idle');
  rec('mbio ngazi '+L+': mzuri anashinda bila gongo; dhaifu na asiyecheza wanashindwa',a.state==='done'&&a.hits===0&&b.state==='over'&&c.state==='over')}}
async function editor(){const {dom,errors}=boot('mhariri');const w=dom.window,E=w.__ed;await sleep(60);E.setTool(1);E.place(0);E.setTool(4);E.place(4);w.document.getElementById('ck').click();
 const code=w.document.getElementById('cd').value,o=E.parse(code);rec('mhariri: msimbo unazalishwa na kusomwa tena',!!o&&E.solve(o)===1&&!errors.length);
 rec('mhariri: msimbo mbovu unakataliwa',E.parse('DX.'+Buffer.from('{"n":9}').toString('base64'))===null&&E.parse('hello')===null);w.close()}
async function hubSmoke(){const errs=[];const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/',beforeParse(w){w.addEventListener('error',e=>errs.push(e.message));w.HTMLCanvasElement.prototype.getContext=()=>null;w.Element.prototype.scrollTo=function(){}}});
 const w=dom.window,d=w.document;await sleep(1800);const lq=d.querySelector('.win #lq');if(lq)lq.click();
 const expect=Object.keys(GAMES).filter(g=>g!=='mhariri').length,cards=d.querySelectorAll('.play[data-g]').length;rec('menyu: kadi za michezo zote ('+expect+')',cards===expect,'zilizopatikana: '+cards);
 let ok=true;for(const g of Object.keys(GAMES).filter(x=>x!=='mhariri')){d.querySelector('.play[data-g="'+g+'"]').click();await sleep(40);if(!new RegExp('"g":"'+g+'"').test(d.getElementById('fr').getAttribute('srcdoc')))ok=false;d.getElementById('bk').click();await sleep(15)}
 rec('menyu: kila kadi inafungua mchezo wake',ok);rec('menyu: hakuna makosa ya JavaScript',!errs.length,errs[0]||'');w.close()}
function es5(){const bad={'=>':/=>/,'let/const':/\b(let|const)\s+[a-zA-Z_$]/,'template':/`/,'?.':/\?\.[a-zA-Z_$\[(]/,'.includes(':/\.includes\(/,'Object.values':/Object\.(values|entries)/,'async/await':/\basync\s+function|\bawait\s/};
 const hub=html.match(/<script>\n([\s\S]*?)<\/script>\s*<\/body>/)[1];let ok=true,why='';const chk=(n,src)=>{for(const k in bad)if(bad[k].test(src)){ok=false;why+=n+':'+k+' '}};
 chk('hub',hub);for(const g in GAMES)chk(g,(GAMES[g].match(/<script>\n([\s\S]*?)<\/script>/g)||[]).join('\n'));rec('msimbo unaendana na TV na vivinjari vya zamani (ES5)',ok,why)}
(async()=>{const only=process.argv[3];
 es5();await hubSmoke();await editor();
 const P=[['mapacha','.dir.hint',6],['ushanga','.b.hint',6],['daladala','.dir.hint',8],['ndoo','.btn.hint, .bk.hint',8],['methali','.w.hint',8],['neno','.tl.hint',8],['mandazi','.mc.hint',8],['pete','.pl.hint',8],['bao','.pit.hint',4]];
 for(const p of P)if(!only||only===p[0])await playthrough(p[0],p[1],p[2]);
 if(!only||only==='mbio')await mbioSim();
 const bad=results.filter(r=>!r[1]).length;console.log('\n'+(results.length-bad)+'/'+results.length+' zimepita'+(bad?', '+bad+' zimeshindwa':''));process.exit(bad?1:0)})();
