// ===== Safaa Safiyyah Word Wonderland — game logic =====
ART.mascot=()=>E(26,24,9,16,'#c9a8f7','transform="rotate(-12 26 24)"')+E(74,24,9,16,'#c9a8f7','transform="rotate(12 74 24)"')+E(26,26,4,10,PK,'transform="rotate(-12 26 26)" stroke="none"')+E(74,26,4,10,PK,'transform="rotate(12 74 26)" stroke="none"')+E(50,64,36,30,'#dcc6fc')+E(50,72,20,17,'#f5ebff',NS)+eyes(38,62,56,4.6)+blush(28,72,67)+P('M44 64Q50 71 56 64','none','stroke-width="2.4"')+C(36,38,6,PK)+C(50,32,7,Y)+C(64,38,6,B)+C(36,38,2.2,Y,NS)+C(64,38,2.2,W,NS)+C(50,32,2.6,O,NS)+star(86,70,8,3.4,Y,'stroke-width="1.8"');

const LOGO='icons/logo.webp';
const logoImg=(c='')=>`<img class="logo ${c}" src="${LOGO}" alt="The Safaa Safiyyah Publication">`;
const $app=document.getElementById('app');
const S={lang:'en',theme:null,level:null,view:'home',qs:[],i:0,stars:0,pool:[]};
let Q={};
const t=k=>UI[S.lang][k];
const wIdx={en:1,ms:2,ar:3};
const wordOf=w=>w[wIdx[S.lang]];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=s=>s.match(/\p{L}\p{M}*|[^\p{L}\p{M}]/gu)||[];
const isL=c=>/^\p{L}/u.test(c);
const baseOf=c=>Array.from(c)[0];
const svg=(k,c='')=>`<svg class="art ${c}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#4b2e83" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${ART[k]()}</g></svg>`;
const star$=(on=true,c='')=>`<svg class="st ${c}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#4b2e83" stroke-width="5" stroke-linejoin="round">${star(50,52,46,20,on?Y:'#efe6fb')}</g></svg>`;
const wcls=()=>S.lang==='ar'?'ar':'lat';
const wattr=()=>S.lang==='ar'?'lang="ar" dir="rtl"':`lang="${S.lang}"`;
const store={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
const themeName=th=>th==='mix'?t('mix'):th[S.lang];
const getTheme=id=>THEMES.find(x=>x.id===id);
const bestKey=(th,lv)=>`ssww-${S.lang}-${th}-${lv}`;

function setDir(){ $app.dir=S.view==='home'?'ltr':UI[S.lang].dir; }
function render(html){ setDir(); $app.innerHTML=`<div class="screen">${html}</div>`; window.scrollTo(0,0); }

// ---------- screens ----------
function showHome(){
  S.view='home';
  const cols=['#ff6fae','#9b6bd6','#ffb020','#3ec7b8','#ff8a3d'];let ci=0;
  const title=['Word','Wonderland'].map(w=>`<span class="w">${w.split('').map(ch=>`<b style="color:${cols[ci++%5]}">${ch}</b>`).join('')}</span>`).join(' ');
  render(`<div class="home">
    <div class="mascot">${logoImg()}</div>
    <div class="brand1">Safaa Safiyyah</div>
    <h1 class="brand2">${title}</h1>
    <p class="sub">English · Bahasa Melayu · <span class="ar" lang="ar">اللُّغَةُ العَرَبِيَّةُ</span></p>
    <div class="langs">
      <button class="btn big pink" data-a="lang" data-v="en"><span>English</span></button>
      <button class="btn big purple" data-a="lang" data-v="ms"><span>Bahasa Melayu</span></button>
      <button class="btn big gold" data-a="lang" data-v="ar"><span class="ar" lang="ar">اللُّغَةُ العَرَبِيَّةُ</span></button>
    </div>
    <button class="btn small gold install" id="inst" data-a="install" hidden>Install app</button>
    <p class="iosnote" id="iosnote" hidden>To install: tap <b>Share</b>, then <b>Add to Home Screen</b></p></div>`);
  refreshInstall();
}
function topbar(title,extra=''){
  return `<div class="topbar"><button class="back" data-a="back" aria-label="${t('back')}">${S.lang==='ar'?'›':'‹'}</button><div class="ttl ${wcls()==='ar'&&S.lang==='ar'?'ar':''}">${title}</div>${extra||'<span class="sp"></span>'}</div>`;
}
function showThemes(){
  S.view='themes';
  const all=[...THEMES,{id:'mix',icon:'star',col:'#ffd84d',mix:true}];
  render(`${topbar(t('theme'))}<div class="grid">${all.map(x=>`<button class="card" style="--c:${x.col}" data-a="theme" data-v="${x.id}">${svg(x.icon)}<span class="${S.lang==='ar'?'ar':''}" ${S.lang==='ar'?'lang="ar"':''}>${x.mix?t('mix'):x[S.lang]}</span></button>`).join('')}</div>`);
}
function showLevels(){
  S.view='levels';
  const th=S.theme==='mix'?{icon:'star',[S.lang]:t('mix')}:getTheme(S.theme);
  const lv=[['easy','pink',1],['mid','purple',2],['adv','gold',3]];
  render(`${topbar(t('level'))}
   <div class="lvhead">${svg(th.icon,'sm')}<span class="${S.lang==='ar'?'ar':''}">${th[S.lang]}</span></div>
   <div class="levels">${lv.map(([k,c,n])=>{const b=store.get(bestKey(S.theme,k));return `<button class="btn lv ${c}" data-a="level" data-v="${k}">
      <span class="stars">${[1,2,3].map(i=>star$(i<=n)).join('')}</span>
      <span class="lt ${S.lang==='ar'?'ar':''}">${t(k)}</span><span class="ld ${S.lang==='ar'?'ar':''}">${t(k+'D')}</span>
      ${b!==null?`<span class="bst">${t('best')}: ${b}/10</span>`:''}</button>`;}).join('')}</div>`);
}

// ---------- game ----------
function startGame(){
  const pool=S.theme==='mix'?THEMES.flatMap(x=>x.words):getTheme(S.theme).words;
  S.pool=pool; S.qs=shuffle(pool).slice(0,10); S.i=0; S.stars=0; nextQ();
}
function frame(inner){
  S.view='game';
  const n=S.qs.length;
  render(`<div class="topbar"><button class="back" data-a="back" aria-label="${t('back')}">${S.lang==='ar'?'›':'‹'}</button>
    <div class="prog"><div class="bar"><i style="width:${(S.i/n)*100}%"></i></div><small class="${S.lang==='ar'?'ar':''}">${t('q')} ${S.i+1} ${t('of')} ${n}</small></div>
    <div class="sc">${star$(true,'sm')}<b id="sc">${S.stars}</b></div></div>${inner}<div id="toast"></div>`);
}
function toast(msg,kind){
  const el=document.getElementById('toast'); if(!el)return;
  el.className=kind; el.innerHTML=`<span class="${S.lang==='ar'?'ar':''}">${msg}</span>`;
  el.style.animation='none'; void el.offsetWidth; el.style.animation='';
}
function good(){
  if(Q.locked)return; Q.locked=true;
  const first=Q.tries===0&&!Q.hinted;
  if(first)S.stars++;
  const sc=document.getElementById('sc'); if(sc)sc.textContent=S.stars;
  document.querySelector('.pic')?.classList.add('yay');
  toast(pick(t('cheers')),'ok');
  setTimeout(()=>{S.i++;nextQ();},1300);
}
function nextQ(){
  if(S.i>=S.qs.length)return showEnd();
  const w=S.qs[S.i]; Q={w,tries:0,hinted:false,locked:false};
  if(S.level==='easy')qEasy(w);
  else if(S.level==='mid')qMid(w);
  else (S.lang==='ar'?qAdvAr(w):qAdvTyped(w));
}
const pic=w=>`<div class="pic">${svg(w[0])}</div>`;

function qEasy(w){
  const others=S.pool.filter(x=>x[0]!==w[0]&&wordOf(x)!==wordOf(w));
  const opts=shuffle([w,...shuffle(others).slice(0,2)]);
  Q.opts=opts;
  frame(`${pic(w)}<div class="prompt ${S.lang==='ar'?'ar':''}">${t('qEasy')}</div>
   <div class="opts">${opts.map(o=>`<button class="opt ${wcls()}" ${wattr()} data-a="opt" data-v="${o[0]}">${wordOf(o)}</button>`).join('')}</div>`);
}

const ALPHA={lat:'abcdefghijklmnopqrstuvwxyz',ar:'ابتثجحخدذرزسشصضطظعغفقكلمنهويةأ'};
function qMid(w){
  const word=wordOf(w), cs=cl(word);
  const idx=cs.map((c,i)=>isL(c)?i:-1).filter(i=>i>=0), n=idx.length;
  const nb=n<=4?1:n<=8?2:3;
  const blanks=shuffle(idx).slice(0,nb).sort((a,b)=>a-b);
  const need=blanks.map(i=>baseOf(cs[i]));
  const alpha=Array.from(S.lang==='ar'?ALPHA.ar:ALPHA.lat);
  const present=new Set(cs.filter(isL).map(c=>baseOf(c).toLowerCase()));
  const extra=shuffle(alpha.filter(a=>!present.has(a))).slice(0,3);
  const bubs=shuffle([...need,...extra]).map((l,k)=>({l,k,used:false}));
  Q.cs=cs;Q.blanks=blanks;Q.filled=new Set();Q.bubs=bubs;Q.need=need;
  const fs=S.lang==='ar'?'':(n>7?` style="font-size:${Math.max(30,Math.floor(500/n))}px"`:'');
  frame(`${pic(w)}<div class="prompt ${S.lang==='ar'?'ar':''}">${t('qMid')}</div><div id="wordline" class="wordline ${wcls()}" ${wattr()}${fs}></div><div class="bubs" ${S.lang==='ar'?'dir="rtl"':''}></div>`);
  drawMid();
}
function drawMid(){
  let out='',run='';
  const flush=()=>{if(run){out+=`<span class="run">${run}</span>`;run='';}};
  Q.cs.forEach((c,i)=>{
    if(Q.blanks.includes(i)&&!Q.filled.has(i)){flush();out+='<span class="blank"></span>';}
    else run+=c;
  });
  flush();
  document.getElementById('wordline').innerHTML=out;
  document.querySelector('.bubs').innerHTML=Q.bubs.map(b=>`<button class="bub ${wcls()}" ${b.used?'disabled':''} data-a="bub" data-v="${b.k}">${b.l}</button>`).join('');
}
function bubClick(k,el){
  if(Q.locked)return;
  const b=Q.bubs[+k]; if(!b||b.used)return;
  const pos=Q.blanks.find(i=>!Q.filled.has(i)&&baseOf(Q.cs[i]).toLowerCase()===b.l.toLowerCase());
  if(pos===undefined){Q.tries++;el.classList.add('bad');toast(t('try'),'no');setTimeout(()=>el.classList.remove('bad'),500);return;}
  Q.filled.add(pos); b.used=true; drawMid();
  if(Q.blanks.every(i=>Q.filled.has(i))){document.getElementById('wordline').classList.add('done');good();}
}

function dashes(cs,reveal){
  let r=0;
  return cs.map(c=>isL(c)?(r++<reveal?`<u class="f">${c}</u>`:'<u></u>'):(c==='-'?'<em>-</em>':'<em class="sp"> </em>')).join('');
}
function qAdvTyped(w){
  const cs=cl(wordOf(w)); Q.cs=cs; Q.reveal=0;
  frame(`${pic(w)}<div class="prompt ${S.lang==='ar'?'ar':''}">${t('qAdvT')}</div><div id="dash" class="dash">${dashes(cs,0)}</div>
   <input id="ans" class="ans" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="${t('ph')}" lang="${S.lang}">
   <div class="row"><button class="btn small purple" data-a="hint">${t('hint')}</button><button class="btn small pink" data-a="check">${t('check')} ✓</button></div>`);
  const inp=document.getElementById('ans'); inp.addEventListener('keydown',e=>{if(e.key==='Enter')A.check();});
  setTimeout(()=>inp.focus(),50);
}
const norm=s=>s.toLowerCase().replace(/[\s\-]/g,'');
function checkTyped(){
  if(Q.locked)return;
  const inp=document.getElementById('ans'); const v=norm(inp.value);
  if(!v)return;
  if(v===norm(wordOf(Q.w))){inp.classList.add('okk');inp.disabled=true;good();return;}
  Q.tries++; inp.classList.add('bad'); setTimeout(()=>inp.classList.remove('bad'),500);
  if(Q.tries>=3){
    Q.locked=true;inp.disabled=true;
    document.getElementById('dash').innerHTML=dashes(Q.cs,99);
    toast(`${t('reveal')}: ${wordOf(Q.w)}`,'no');
    setTimeout(()=>{S.i++;nextQ();},2600);
  } else toast(t('try'),'no');
}
function hintTyped(){
  if(Q.locked)return; Q.hinted=true;
  const total=Q.cs.filter(isL).length; if(Q.reveal<total-1)Q.reveal++;
  document.getElementById('dash').innerHTML=dashes(Q.cs,Q.reveal);
}

function qAdvAr(w){
  const cs=cl(wordOf(w)); const exp=cs.filter(isL);
  Q.cs=cs;Q.exp=exp;Q.placed=[];
  Q.tiles=shuffle(exp.map((c,i)=>({c,i,used:false})));
  frame(`${pic(w)}<div class="prompt ar">${t('qAdvA')}</div><div id="ansline" class="ansline ar" lang="ar" dir="rtl"></div><div class="tiles" dir="rtl"></div>`);
  drawAr();
}
function drawAr(){
  let out='',n=0;
  for(const c of Q.cs){ if(isL(c)){ if(n>=Q.placed.length)break; out+=Q.placed[n++]; } else out+=c; }
  const left=Q.exp.length-Q.placed.length;
  document.getElementById('ansline').innerHTML=`<span class="got">${out}</span>${left>0?`<span class="dots">${' •'.repeat(left)}</span>`:''}`;
  document.querySelector('.tiles').innerHTML=Q.tiles.map((t_,k)=>`<button class="tile ar" lang="ar" ${t_.used?'disabled':''} data-a="tile" data-v="${k}">${t_.c}</button>`).join('');
}
function tileClick(k,el){
  if(Q.locked)return; const tl=Q.tiles[+k]; if(!tl||tl.used)return;
  if(tl.c===Q.exp[Q.placed.length]){
    tl.used=true;Q.placed.push(tl.c);drawAr();
    if(Q.placed.length===Q.exp.length){document.getElementById('ansline').classList.add('done');good();}
  } else {Q.tries++;el.classList.add('bad');toast(t('try'),'no');setTimeout(()=>el.classList.remove('bad'),500);}
}

// ---------- end ----------
function showEnd(){
  S.view='end';
  const n=S.qs.length, sc=S.stars, ratio=sc/n, big=ratio>=.8?3:ratio>=.5?2:1;
  const key=bestKey(S.theme,S.level), prev=+store.get(key)||0; if(sc>prev)store.set(key,String(sc));
  const msg=t('end')[big-1];
  render(`<div class="end"><div class="mascot big">${logoImg()}</div>
   <div class="bigstars">${[1,2,3].map(i=>star$(i<=big,'xl')).join('')}</div>
   <h2 class="${S.lang==='ar'?'ar':''}">${msg}</h2>
   <div class="score">${sc} / ${n}</div>
   <div class="endbtns"><button class="btn big pink" data-a="again"><span>${t('again')}</span></button>
   <button class="btn big purple" data-a="themes"><span>${t('theme')}</span></button>
   <button class="btn big gold" data-a="home"><span>${t('home')}</span></button></div></div><div class="confetti"></div>`);
  const cf=document.querySelector('.confetti'); const cols=['#ff6fae','#9b6bd6','#ffd84d','#5ed6c8','#ffa94d','#7cc8ff'];
  cf.innerHTML=Array.from({length:42},()=>`<i style="left:${Math.random()*100}%;background:${pick(cols)};animation-delay:${Math.random()*1.6}s;animation-duration:${2.6+Math.random()*2}s;transform:rotate(${Math.random()*360}deg)"></i>`).join('');
}

// ---------- install (PWA) ----------
let deferredPrompt=null;
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
function refreshInstall(){
  const b=document.getElementById('inst'), n=document.getElementById('iosnote'); if(!b||!n)return;
  if(standalone()){b.hidden=true;n.hidden=true;return;}
  b.hidden=!deferredPrompt;
  n.hidden=!(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream&&deferredPrompt===null);
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;refreshInstall();});
window.addEventListener('appinstalled',()=>{deferredPrompt=null;refreshInstall();});
async function doInstall(){
  if(!deferredPrompt)return;
  deferredPrompt.prompt();
  try{await deferredPrompt.userChoice;}catch(e){}
  deferredPrompt=null; refreshInstall();
}

// ---------- actions ----------
const A={
  lang(v){S.lang=v;showThemes();},
  theme(v){S.theme=v;showLevels();},
  level(v){S.level=v;startGame();},
  back(){ if(S.view==='levels')showThemes(); else if(S.view==='themes')showHome(); else if(S.view==='game')showLevels(); else showHome(); },
  home(){showHome();}, themes(){showThemes();}, again(){startGame();},
  opt(v,el){
    if(Q.locked)return;
    if(v===Q.w[0]){el.classList.add('ok');$app.querySelectorAll('.opt').forEach(b=>b.disabled=true);good();}
    else{Q.tries++;el.classList.add('bad');el.disabled=true;toast(t('try'),'no');}
  },
  bub(v,el){bubClick(v,el);}, tile(v,el){tileClick(v,el);},
  check(){checkTyped();}, hint(){hintTyped();}, install(){doInstall();}
};
$app.addEventListener('click',e=>{const b=e.target.closest('[data-a]'); if(!b||b.disabled)return; A[b.dataset.a]?.(b.dataset.v,b);});
showHome();
