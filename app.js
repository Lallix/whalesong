{
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wait=ms=>new Promise(r=>setTimeout(r,ms));
const NN=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],nname=m=>NN[((Math.round(m)%12)+12)%12]+(Math.floor(Math.round(m)/12)-1);
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const whale=(c='whale')=>`<svg class="${c}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 124 84" width="248" height="168" aria-hidden="true"><path d="M114 50C114 70 90 78 64 76 42 74 28 64 20 48 16 40 12 36 5 34 3 25 9 19 16 21 16 12 24 8 31 12 33 21 28 28 29 35 37 26 52 18 74 18 100 18 114 32 114 50Z" fill="#5140c9"/><path d="M113 55C108 71 88 78 64 76 48 75 36 69 28 60 54 68 88 67 113 55Z" fill="#f4f0ff"/><path d="M50 66c4 4 6 7 6 10M66 67c3 3 4 6 4 9M82 66c2 3 2 6 1 8" stroke="#c3b5f2" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M66 56C64 70 54 80 45 78 45 66 53 57 66 56Z" fill="#38289a"/><circle cx="93" cy="41" r="6" fill="#fff"/><circle cx="95" cy="41" r="3.6" fill="#1d1147"/><circle cx="96.3" cy="39.6" r="1.2" fill="#fff"/><circle cx="86" cy="52" r="4" fill="#ff9ccb"/><path d="M112 51c-5 5-12 6-17 3" stroke="#1d1147" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M76 15C76 8 70 5 66 7M76 15C76 8 82 5 86 7" stroke="#f4f0ff" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`;
const ic={sing:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',breath:'<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h6"/>',learn:'<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',friends:'<circle cx="8" cy="8" r="4"/><path d="M1 21c0-5 3-7 7-7s7 2 7 7M16 4a4 4 0 0 1 0 8M18 14c3 1 5 3 5 7"/>',me:'<circle cx="12" cy="8" r="5"/><path d="M3 22c0-6 4-8 9-8s9 2 9 8"/>',flame:'<path fill="currentColor" d="M12 2c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-3 1-6 1-10z"/>',pearl:'<circle cx="12" cy="12" r="9" fill="#fff"/><path d="M7 11a5 5 0 0 1 4-4"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,2800)};

/* ---------- saved progress (this phone only) ---------- */
const KEY='whalesong.v1';let S={name:'',lo:0,hi:0,best:{},tries:{},pearls:0,streak:0,last:'',count:0,days:[],friends:[]};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const streak=()=>S.last===day()||S.last===day(-1)?S.streak:0,today=()=>S.last===day()?S.count:0;
const starsOf=s=>s>=85?3:s>=65?2:s>=35?1:0;
const passed=id=>(S.best[id]||0)>=35,open=i=>i===0||passed(LESSONS[i].id)||passed(LESSONS[i-1].id);
const byId=id=>LESSONS.find(l=>l.id===id);

/* ---------- pages ---------- */
let tab='learn';
const TABS=[['learn','Learn','sing'],['friends','Friends','friends'],['me','Me','me']];
function pick(){
 const next=LESSONS.find((l,i)=>open(i)&&!passed(l.id));
 const done=LESSONS.filter(l=>l.k!=='learn'&&passed(l.id)).sort((a,b)=>S.best[a.id]-S.best[b.id]);
 if(done[0]&&S.best[done[0].id]<65&&today()%2===1)return[done[0],`${done[0].g} is your quietest skill right now. Your best here is ${S.best[done[0].id]}, so a second star is close.`];
 if(next)return[next,next.k==='learn'?'A one-minute read, then two quick questions.':next.tip];
 return[done[0]||LESSONS[0],'You’ve finished the path. This is the one with the most room to grow.'];
}
function render(){
 $('#hStreak').innerHTML=icon('flame')+`${streak()}<span style="font-weight:600;font-size:14px">day${streak()===1?'':'s'}</span>`;
 $('#hPearl').innerHTML=icon('pearl')+S.pearls;
 $('#hToday').textContent=today()>=3?'Daily goal done!':`Today ${today()} of 3`;
 $('#tabs').innerHTML=TABS.map(([k,t,i])=>`<button data-tab="${k}" ${k===tab?'aria-current="page"':''}>${icon(i)}${t}</button>`).join('');
 $('#app').innerHTML=({learn:vLearn,friends:vFriends,me:vMe})[tab]();
}
function vLearn(){
 const[p,why]=pick();let cur=LESSONS.findIndex((l,i)=>open(i)&&!passed(l.id));
 return`<div class="hero">${whale()}<div class="wrap"><div class="pick"><small>Picked for ${S.name?esc(S.name):'you'}</small><h1>${p.t}</h1><p>${why}</p><button class="btn" data-go="${p.id}">Start</button></div>${Install.card('learn')}</div></div>`+
 UNITS.map(([t,d],u)=>`<section class="unit u${u}"><div class="wrap"><h2>${t}</h2><p>${d}</p><div class="path">${LESSONS.map((l,i)=>{if(l.u!==u)return'';
  const st=passed(l.id)?'done':i===cur?'now':open(i)?'':'lock',n=starsOf(S.best[l.id]||0);
  return`<div class="stop" style="margin-left:calc((100% - 150px)*${(.5+.42*Math.sin(i*1.15)).toFixed(2)})"><button class="node ${st}" data-go="${l.id}" ${st==='lock'?'aria-disabled="true"':''} aria-label="${l.t}${st==='lock'?', locked':''}">${icon(st==='lock'?'lock':l.k)}</button><b>${l.t}</b><span class="stars" aria-label="${n} stars">${n?'★'.repeat(n)+'☆'.repeat(3-n):''}</span></div>`}).join('')}</div></div></section>`).join('');
}
function vFriends(){
 const sung=LESSONS.filter(l=>l.k!=='learn'&&S.best[l.id]);
 return`<div class="page"><div class="wrap"><h1>Challenge a friend</h1><p>Send your best score. They play the same lesson in their own voice range and send theirs back.</p>
 ${sung.length?sung.map(l=>`<div class="row"><b>${l.t}</b><span>${S.best[l.id]}</span><button class="again" data-ch="${l.id}">Send</button></div>`).join(''):'<p><b>Finish a singing or breathing lesson first,</b> then you’ll have a score to send.</p>'}
 <h2>Got a code?</h2><p>Paste the whole message or just the code.</p><input id="codeIn" aria-label="Challenge code" placeholder="WS-…" autocomplete="off" autocapitalize="off"><button class="btn" data-act="code">Open challenge</button>
 <h2>Scoreboard</h2>${S.friends.length?S.friends.map((f,i)=>{const m=S.best[f.l]||0;return`<div class="row"><b>${esc(f.n)}<small>${byId(f.l).t}: ${!m?'your turn':m>f.s?'you’re ahead':m===f.s?'a tie':'they’re ahead'}</small></b><span>${m||'–'} : ${f.s}<small>you : them</small></span><button class="again" data-vs="${i}">Play</button></div>`}).join(''):'<p>Friends show up here once you open one of their codes.</p>'}</div></div>`;
}
const BADGES=[['First splash','Finish a lesson',()=>Object.values(S.best).some(v=>v>=35)],['Three-day swim','Practise 3 days in a row',()=>S.streak>=3],['Week at sea','Practise 7 days in a row',()=>S.streak>=7],['Bullseye','Score 95 or more in a song lesson',()=>LESSONS.some(l=>l.k==='sing'&&S.best[l.id]>=95)],['Reef explorer','Finish the shallows',()=>LESSONS.filter(l=>l.u===0).every(l=>passed(l.id))],['Ocean voice','Finish the whole path',()=>LESSONS.every(l=>passed(l.id))]];
function week(){const m=(new Date().getDay()+6)%7;return'MTWTFSS'.split('').map((c,i)=>`<span class="${S.days.includes(day(i-m))?'on':''} ${i===m?'td':''}" ${i===m?'aria-label="Today"':''}>${c}</span>`).join('')}
function vMe(){
 return`<div class="page"><div class="wrap"><h1>${S.name?esc(S.name):'Me'}</h1><label for="nick">Nickname friends will see</label><input id="nick" maxlength="14" value="${esc(S.name)}" autocomplete="off">
 <h2>This week</h2><div class="week">${week()}</div>
 <h2>Stars by skill</h2>${SKILLS.map(k=>{const a=LESSONS.filter(l=>l.g===k),n=a.reduce((x,l)=>x+starsOf(S.best[l.id]||0),0);return`<div class="sk">${k}<i><i style="width:${n/a.length/3*100}%"></i></i><span>${n} of ${a.length*3}</span></div>`}).join('')}
 <h2>My voice range</h2><p>${S.lo?`<b>${nname(S.lo)} to ${nname(S.hi)}</b>. Every lesson is moved to fit.`:'Not set yet.'}</p><button class="btn" data-act="range">${S.lo?'Test it again':'Find my range'}</button>
 <h2>Badges</h2><div class="badges">${BADGES.map(([t,d,f])=>`<div class="${f()?'on':''}"><b>${t}</b>${d}</div>`).join('')}</div>
 ${Install.card('me')}
 <h2>Privacy</h2><p>Your singing is checked on this phone and isn’t uploaded. A challenge code holds only your nickname, the lesson and your score.</p>
 <button class="btn text" data-act="reset">Clear all my progress</button></div></div>`;
}

/* ---------- sound and mic ---------- */
let ac,an,stream,buf,finger=false,fy=null,session=0,recorder,chunks=[],recUrl;
const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();return ac.resume()};
async function mic(){
 await audio();if(stream&&stream.active)return;
 if(!navigator.mediaDevices?.getUserMedia)throw new Error('none');
 stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 an=ac.createAnalyser();an.fftSize=2048;buf=new Float32Array(2048);ac.createMediaStreamSource(stream).connect(an);
}
function micOff(){try{if(recorder&&recorder.state!=='inactive')recorder.stop()}catch(e){}stream?.getTracks().forEach(t=>t.stop());stream=null;an=null}
const rms=()=>{if(!an)return 0;an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;return Math.sqrt(s/buf.length)};
/* YIN pitch detection: returns a MIDI note number, or null when nobody is singing */
function yin(b,sr){
 let e=0;for(const v of b)e+=v*v;if(Math.sqrt(e/b.length)<.006)return null;
 const W=1024,max=Math.min(1000,Math.floor(sr/65)),min=Math.floor(sr/1200),d=new Float32Array(max+1);let run=0,tau=-1;
 for(let t=1;t<=max;t++){let s=0;for(let i=0;i<W;i++){const x=b[i]-b[i+t];s+=x*x}run+=s;d[t]=run?s*t/run:1}
 for(let t=min;t<max;t++)if(d[t]<.15){while(t+1<max&&d[t+1]<d[t])t++;tau=t;break}
 if(tau<0)return null;
 const a=d[tau-1],c=d[tau+1],m=d[tau],q=a+c-2*m,f=sr/(tau+(q?(a-c)/(2*q):0));
 return 69+12*Math.log2(f/440);
}
const pitch=()=>{if(!an)return null;an.getFloatTimeDomainData(buf);return yin(buf,ac.sampleRate)};
function tone(m,at,dur,to){
 const g=ac.createGain(),f=440*2**((m-69)/12);g.connect(ac.destination);
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.3,at+.015);g.gain.exponentialRampToValueAtTime(to!=null?.2:.09,at+dur*.85);g.gain.linearRampToValueAtTime(0,at+dur);
 [[1,'triangle',1],[2,'sine',.3],[3,'sine',.1]].forEach(([h,ty,v])=>{const o=ac.createOscillator(),k=ac.createGain();o.type=ty;k.gain.value=v;o.frequency.setValueAtTime(f*h,at);if(to!=null)o.frequency.exponentialRampToValueAtTime(440*2**((to-69)/12)*h,at+dur);o.connect(k).connect(g);o.start(at);o.stop(at+dur+.05);live.push(o)});
}
let live=[];const hush=()=>{live.forEach(o=>{try{o.stop()}catch(e){}});live=[]};
const chime=()=>{if(ac)[72,76,79,84].forEach((m,i)=>tone(m,ac.currentTime+i*.09,.35))};

/* ---------- lesson screens ---------- */
const body=$('#body'),cap=$('#cap'),pg=p=>$('#pg').style.width=p*100+'%';
const say=(a,b='')=>{cap.hidden=false;cap.textContent=a;if(b){const s=document.createElement('small');s.textContent=b;cap.append(s)}};
function sheet(h){cap.hidden=true;body.innerHTML=`<div class="sheet">${h}</div>`;$('#play').scrollTop=0}
const tap=ids=>new Promise(r=>ids.forEach(i=>{const b=body.querySelector('#'+i);if(b)b.onclick=()=>r(i)}));
function enter(){session++;$('#play').hidden=false;document.body.style.overflow='hidden';pg(0);return session}
function leave(){session++;hush();micOff();finger=false;$('#play').hidden=true;document.body.style.overflow='';body.innerHTML='';cap.hidden=true;render()}
async function needMic(id){
 try{await mic();finger=false;return true}catch(e){
  if(id!==session)return false;
  sheet(`${whale()}<h1>I can’t hear you</h1><p>The microphone is off or blocked. Open Whalesong in Chrome, tap Allow when it asks, and try again.</p><p>You can also look around by steering the whale with your finger. Those scores don’t count.</p><button class="btn" id="re">Try the mic again</button><button class="btn soft" id="fi">Use my finger</button>`);
  const a=await tap(['re','fi']);if(id!==session)return false;
  if(a==='re')return needMic(id);await audio();finger=true;return true}
}
async function rangeTest(id){
 sheet(`${whale()}<h1>Find your range</h1><p>Sing one low note and one high note. Go for comfortable, not extreme. I’ll fit every lesson to your voice.</p><button class="btn" id="go">Start</button><button class="btn text" id="man">Choose it myself</button>`);
 let a=await tap(['go','man']);if(id!==session)return false;
 if(a==='go'){if(!await needMic(id))return false;if(finger)a='man'}
 if(a==='go'){
  const got=[];
  for(const w of['low','high']){
   sheet(`<h1>Hold a comfy ${w} note</h1><p>Sing “ah” until the ring is full.</p><svg viewBox="0 0 200 200" width="220" height="220" role="img" aria-label="Hold progress"><circle cx="100" cy="100" r="84" fill="#fff" stroke="#d9d0f7" stroke-width="18"/><circle id="ring" cx="100" cy="100" r="84" fill="none" stroke="#7a35ee" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="0 200" transform="rotate(-90 100 100)"/><text id="nn" x="100" y="116" text-anchor="middle" font-size="46" font-weight="800" fill="#1d1147">…</text></svg><button class="btn text" id="man">Choose it myself</button>`);
   let man=false;body.querySelector('#man').onclick=()=>man=true;
   let run=[],t0=0;
   while(id===session&&!man){
    const p=pitch();
    if(p!=null){const ref=run.length?run.slice(-12).sort((x,y)=>x-y)[Math.floor(Math.min(12,run.length)/2)]:p;if(Math.abs(p-ref)>.8){run=[p];t0=performance.now()}else{if(!run.length)t0=performance.now();run.push(p)}body.querySelector('#nn').textContent=nname(p)}
    else if(run.length)run.pop();
    const k=run.length>4?clamp((performance.now()-t0)/1300,0,1):0;body.querySelector('#ring').setAttribute('stroke-dasharray',k*100+' 200');
    if(k>=1){run.sort((x,y)=>x-y);got.push(run[run.length>>1]);tone(84,ac.currentTime,.3);break}
    await wait(40)}
   if(id!==session)return false;if(man){a='man';break}
   if(w==='low'){sheet(`${whale()}<h1>Got it: ${nname(got[0])}</h1><p>Now the high one.</p>`);await wait(1500);if(id!==session)return false}
  }
  if(a==='go'){let[l,h]=got.map(Math.round);if(h<l)[l,h]=[h,l];
   if(h-l<7){sheet(`${whale()}<h1>Those were very close</h1><p>Let’s try again with a lower low note or a higher high note. Or pick the voice that sounds most like you.</p><button class="btn" id="ag">Try again</button><button class="btn soft" id="man">Choose it myself</button>`);const b=await tap(['ag','man']);if(id!==session)return false;if(b==='ag')return rangeTest(id);a='man'}
   else{S.lo=l;S.hi=h}}
 }
 if(a==='man'){
  sheet(`<h1>Which sounds like you?</h1><p>You can change this later under Me.</p><button class="opt" id="r1">Higher voice<br><small>Many children and higher women’s voices</small></button><button class="opt" id="r2">Middle voice<br><small>Lower women’s and higher men’s voices</small></button><button class="opt" id="r3">Lower voice<br><small>Many men’s voices</small></button>`);
  const r=await tap(['r1','r2','r3']);if(id!==session)return false;[S.lo,S.hi]={r1:[58,75],r2:[53,70],r3:[43,60]}[r]}
 save();return true;
}
async function welcome(id){
 sheet(`${whale()}<h1>Hi, I’m Humla!</h1><p>I’m a humpback whale, and I swim wherever your voice goes. What should I call you?</p><input id="nm" maxlength="14" aria-label="Nickname" placeholder="Nickname, not your full name" autocomplete="off"><button class="btn" id="ok">Let’s sing</button>`);
 await tap(['ok']);if(id!==session)return false;S.name=body.querySelector('#nm').value.trim()||'Singer';save();return true;
}
async function start(lid,vs){
 const l=byId(lid),id=enter();
 if(!S.name&&!await welcome(id))return;
 if(l.k==='sing'&&!S.lo&&!await rangeTest(id))return;
 if(l.k==='learn')return learn(l,id);
 pg(0);
 sheet(`${whale()}<h1>${l.t}</h1>${vs?`<p><b>${esc(vs.n)} scored ${vs.s}. Can you beat it?</b></p>`:''}<p>${l.tip}</p><p><small>${l.k==='sing'?'First you listen, then it’s your turn. Three rounds.':l.puffs?'Two tries, eight puffs each.':`Two tries. The goal is ${l.goal} seconds.`}</small></p><button class="btn" id="go">I’m ready</button>`);
 await tap(['go']);if(id!==session||!await needMic(id))return;
 startRec();
 const r=l.k==='breath'?await breath(l,id):await sing(l,id);
 if(id!==session||!r)return;
 await stopRec();if(id!==session)return;finish(l,r,vs);
}
function startRec(){chunks=[];if(recUrl)URL.revokeObjectURL(recUrl);recUrl=null;recorder=null;if(finger||!stream||!window.MediaRecorder)return;try{recorder=new MediaRecorder(stream);recorder.ondataavailable=e=>e.data.size&&chunks.push(e.data);recorder.start()}catch(e){recorder=null}}
const stopRec=()=>new Promise(r=>{if(!recorder||recorder.state==='inactive')return r();recorder.onstop=()=>{if(chunks.length)recUrl=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));r()};recorder.stop();setTimeout(r,1500)});

/* ---------- the singing game ---------- */
const wImg=new Image();wImg.src='data:image/svg+xml,'+encodeURIComponent(whale());
function canvas(){
 body.innerHTML='<canvas id="sea" role="img" aria-label="Whale swimming through notes"></canvas>';
 const c=body.firstChild,g=c.getContext('2d');let w,h;
 const fit=()=>{const r=c.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);if(r.width!==w||r.height!==h){w=r.width;h=r.height;c.width=w*k;c.height=h*k;g.setTransform(k,0,0,k,0,0)}return[w,h]};
 fy=null;const mv=e=>{if(e.buttons||e.pointerType==='touch')fy=(e.clientY-c.getBoundingClientRect().top)/h};
 c.onpointerdown=e=>{c.setPointerCapture?.(e.pointerId);fy=(e.clientY-c.getBoundingClientRect().top)/h};c.onpointermove=mv;c.onpointerup=c.onpointercancel=()=>fy=null;
 return{g,fit};
}
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function sea(g,w,h,t){
 const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#74bdff');s.addColorStop(1,'#2a5fdc');g.fillStyle=s;g.fillRect(0,0,w,h);
 g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<4;i++){const x=w*(.1+i*.27);g.beginPath();g.moveTo(x,0);g.lineTo(x+50,0);g.lineTo(x-40,h);g.lineTo(x-150,h);g.fill()}
 g.fillStyle='#d6c6ff';g.beginPath();g.moveTo(0,h);g.lineTo(0,h-22);for(let x=0;x<=w+20;x+=20)g.lineTo(x,h-20-7*Math.sin((x+(reduce?0:t*24))/60));g.lineTo(w,h);g.fill();
}
function homeNote(l){const st=l.n.flatMap(n=>n[2]!=null?[n[0],n[2]]:[n[0]]),span=Math.max(...st),room=S.hi-S.lo-span-(ROUNDS-1);return Math.round(S.lo+Math.max(0,room/2))}
async function sing(l,id){
 const{g,fit}=canvas(),home=homeNote(l);say('Listen first');fit();
 const all=[];let sm=null;
 for(let r=0;r<ROUNDS;r++){
  let at=0;const notes=l.n.map(([s,b,e],i)=>{const n={w:l.w?l.w[i]:e!=null?'':l.v,a:home+r+s,b:home+r+(e??s),t:at,d:b*l.s,glide:e!=null,ok:0,n:0,dev:[]};at+=n.d;return n});
  const len=at,lo=Math.min(...notes.map(n=>Math.min(n.a,n.b)))-4,hi=Math.max(...notes.map(n=>Math.max(n.a,n.b)))+4;
  for(const mode of['listen','sing']){
   const lead=mode==='listen'?1.1:1.9,t0=ac.currentTime+lead;
   say(mode==='listen'?'Listen first':`Your turn: “${l.v}”`,mode==='sing'&&finger?'Finger mode: drag up and down':`Round ${r+1} of ${ROUNDS}`);
   if(mode==='listen')notes.forEach(n=>tone(n.a,t0+n.t,n.d*(n.glide?1:.95),n.glide?n.b:null));
   const trail=[];let lastP=0,p=null;
   await new Promise(done=>{const frame=()=>{
    if(id!==session)return done();
    const t=ac.currentTime-t0,[w,h]=fit(),px=clamp(w/4.2,80,150),nx=w*.3,Y=m=>h-44-(m-lo)/(hi-lo)*(h-88),bh=clamp((h-88)/(hi-lo)*1.25,18,44);
    const tm=mode==='sing'&&!finger?t-.09:t;/* allow for mic delay */
    const cur=notes.find(n=>tm>=n.t&&tm<n.t+n.d),tgt=n=>n.a+(n.b-n.a)*clamp((tm-n.t)/n.d,0,1);
    if(mode==='listen')p=cur?tgt(cur):null;
    else if(finger)p=fy==null?null:lo+(h-44-fy*h)/(h-88)*(hi-lo);
    else if(performance.now()-lastP>28){lastP=performance.now();p=pitch()}
    const ref=cur?tgt(cur):tm<0?notes[0].a:notes.at(-1).b;
    let sp=p;if(p!=null&&!finger)sp=ref+((((p-ref+6)%12)+12)%12-6);/* any octave is fine */
    if(sp!=null)sm=sm==null?sp:sm+(sp-sm)*.4;
    const off=cur&&sp!=null?sp-tgt(cur):null;
    if(mode==='sing'&&cur&&tm-cur.t>Math.min(.14,cur.d*.3)){cur.n++;if(off!=null){const a=Math.abs(off);cur.ok+=a<=.5?1:a<=1?.5:0;if(a<3)cur.dev.push(off)}}
    sea(g,w,h,ac.currentTime);
    g.lineCap='round';
    for(const n of notes){const x=nx+(n.t-t)*px+bh/2,x2=nx+(n.t+n.d-t)*px-bh/2-4,on=n===cur,q=n.n?n.ok/n.n:0;
     if(x2<-60||x>w+60)continue;
     g.beginPath();g.moveTo(x,Y(n.a));g.lineTo(Math.max(x+.1,x2),Y(n.b));g.lineWidth=bh;g.strokeStyle=mode==='sing'&&t>n.t+n.d?(q>.55?'#ffd45c':'rgba(255,255,255,.4)'):on?'#ffd45c':'#f6f3ff';g.stroke();
     if(n.w&&bh>=20){g.fillStyle='#1d1147';g.font='600 15px Poppins,sans-serif';g.textAlign='center';g.fillText(n.w,(x+Math.max(x,x2))/2,Y(n.a)+5)}}
    if(sp!=null)trail.push([t,sm]);while(trail.length&&trail[0][0]<t-2)trail.shift();
    g.fillStyle='#ff7fc0';for(const[a,m]of trail){const x=nx+(a-t)*px;if(x>0){g.globalAlpha=clamp(1+(a-t)/2,0,1);g.beginPath();g.arc(x,Y(m),4,0,7);g.fill()}}g.globalAlpha=1;
    const wy=Y(clamp(sm??ref,lo-1,hi+1)),good=off!=null&&Math.abs(off)<=.5;
    if(good&&mode==='sing'){g.strokeStyle='#ffd45c';g.lineWidth=4;g.beginPath();g.arc(nx-8,wy,44,0,7);g.stroke()}
    if(wImg.complete)g.drawImage(wImg,nx-52,wy-32,90,61);
    if(mode==='sing'&&t<0){g.fillStyle='#fff';g.font='800 64px Poppins,sans-serif';g.textAlign='center';g.fillText(Math.max(1,Math.ceil(-t/(lead/3))),w/2,84)}
    else if(mode==='sing'&&off!=null&&!good){g.fillStyle='#fff';g.font='800 20px Poppins,sans-serif';g.textAlign='center';g.fillText(off<0?'A little higher':'A little lower',w/2,38)}
    pg((r+(mode==='sing'?.5:0)+.5*clamp(t/len,0,1))/ROUNDS);
    t>len+.35?done():requestAnimationFrame(frame)};frame()});
   if(id!==session)return null;
  }
  all.push(...notes);
 }
 const scored=all.map(n=>({...n,q:n.n?Math.min(1,n.ok/n.n/.75):0}));
 const score=Math.round(100*scored.reduce((s,n)=>s+n.q*n.d,0)/scored.reduce((s,n)=>s+n.d,0));
 return{score,tip:coach(scored,home)};
}
function coach(ns,home){
 const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,dv=ns.flatMap(n=>n.dev);
 if(dv.length<20)return'I could hardly hear you. Hold the phone closer and sing a bit more clearly.';
 const mid=home+1+Math.max(...ns.map(n=>n.a-home))/2,H=ns.filter(n=>n.a>mid).flatMap(n=>n.dev),L=ns.filter(n=>n.a<=mid).flatMap(n=>n.dev);
 if(H.length>10&&mean(H)<-.3)return'Your high notes came out a little flat. Imagine the note before you sing it, and keep the air moving.';
 if(H.length>10&&mean(H)>.3)return'Your high notes went a little sharp. Try them softer and more relaxed.';
 if(L.length>10&&mean(L)<-.3)return'Your lower notes sagged a bit. Keep them light instead of pushing down.';
 if(L.length>10&&mean(L)>.3)return'Your lower notes were a little sharp. Let your jaw drop and relax into them.';
 const wob=mean(ns.filter(n=>n.dev.length>5).map(n=>{const m=mean(n.dev);return Math.sqrt(mean(n.dev.map(x=>(x-m)**2)))}));
 if(wob>.45)return'You found the notes, but they wobbled. A slower, steadier breath will help.';
 return'Nicely centred notes. You stayed close to the middle almost all the way.';
}
async function breath(l,id){
 const{g,fit}=canvas(),best=[];
 const loop=(sec,label,sub,fn)=>new Promise(done=>{say(label,sub);const t0=ac.currentTime;const f=()=>{if(id!==session)return done();const t=ac.currentTime-t0,[w,h]=fit(),k=fn(t);sea(g,w,h,ac.currentTime);
  const R=Math.min(w,h)*.38,cx=w/2,cy=h/2;g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(cx,cy,R*(.55+.45*clamp(k.fill,0,1)),0,7);g.fill();
  if(k.arc!=null){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=14;g.beginPath();g.arc(cx,cy,R+12,0,7);g.stroke();g.strokeStyle='#ffd45c';g.lineCap='round';g.beginPath();g.arc(cx,cy,R+12,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(k.arc,.001,1));g.stroke()}
  if(wImg.complete)g.drawImage(wImg,cx-75,cy-62,150,102);
  g.fillStyle='#1d1147';g.font='800 34px Poppins,sans-serif';g.textAlign='center';if(k.txt)g.fillText(k.txt,cx,cy+78);
  (k.end||t>=sec)?done():requestAnimationFrame(f)};f()});
 for(let r=0;r<2;r++){
  let floor=[],held=0,quiet=0,on=false,prev=0;
  await loop(1.2,'Shh, stay quiet','Checking how noisy the room is',()=>{floor.push(rms());return{fill:0}});if(id!==session)return null;
  floor.sort((a,b)=>a-b);const th=Math.max(.004,floor[floor.length>>1]*2.5);
  await loop(3.2,'Breathe in slowly','Tummy out, shoulders still',t=>({fill:t/3,txt:String(Math.max(1,Math.ceil(3.2-t)))}));if(id!==session)return null;
  if(l.puffs){let gap=1;await loop(9,'Puff! Eight short “ss”',finger?'Finger mode: tap the screen':'Leave a tiny gap after each one',t=>{const dt=t-prev;prev=t;const a=finger?fy!=null:rms()>th;if(a){if(gap>.07)held++;gap=0}else gap+=dt;pg((r+clamp(held/l.goal,0,1))/2);return{fill:a?1:.3,arc:held/l.goal,txt:held+' of '+l.goal,end:held>=l.goal||(held&&gap>2)}})}
  else await loop(l.goal+8,'Now “sss”, soft and even',finger?'Finger mode: press and hold the screen':`Aim for ${l.goal} seconds`,t=>{const dt=t-prev;prev=t;const a=finger?fy!=null:rms()>th;
   if(a){on=true;held+=dt+quiet;quiet=0}else if(on)quiet+=dt;
   pg((r+clamp(held/l.goal,0,1))/2);
   return{fill:1-held/l.goal,arc:held/l.goal,txt:held.toFixed(1)+' s',end:held>=l.goal||(on&&quiet>.45)||(!on&&t>6)}});
  if(id!==session)return null;best.push(Math.min(held,l.goal));
  if(r===0){await loop(2.5,best[0]>=l.goal?'You made it!':l.puffs?`${best[0]} puffs`:`${best[0].toFixed(1)} seconds`,'Breathe normally. One more coming up.',()=>({fill:.4}));if(id!==session)return null}
 }
 const b=Math.max(...best);if(l.puffs)return{score:Math.round(b/l.goal*100),tip:b>=l.goal?'Eight crisp puffs. That bounce helps you sing fast notes cleanly.':'I counted '+b+'. Leave a clear little silence between puffs so I can tell them apart.'};return{score:Math.round(b/l.goal*100),tip:b>=l.goal?`A full ${l.goal} seconds. That steady air is what holds long notes up.`:b<1?'I didn’t catch your “sss”. Hold the phone closer and try once more.':`Your best was ${b.toFixed(1)} seconds. Let out less air at the start and it will last longer.`};
}
async function learn(l,id){
 const n=l.cards.length+l.q.length;let right=0;
 for(let i=0;i<l.cards.length;i++){pg(i/n);sheet(`${whale()}<h1>${i?'':l.t}</h1><p style="font-size:19px">${l.cards[i]}</p><button class="btn" id="nx">Next</button>`);await tap(['nx']);if(id!==session)return}
 for(let i=0;i<l.q.length;i++){const[q,o,a]=l.q[i];pg((l.cards.length+i)/n);
  sheet(`<h1>${q}</h1>${o.map((x,j)=>`<button class="opt" id="o${j}">${x}</button>`).join('')}<div id="fb" aria-live="polite" style="margin-top:16px;font-weight:600"></div>`);
  const c=+(await tap(o.map((_,j)=>'o'+j))).slice(1);if(id!==session)return;
  if(c===a)right++;body.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===a)b.classList.add('ok');else if(j===c)b.classList.add('no')});
  body.querySelector('#fb').innerHTML=(c===a?'That’s it!':`Not quite. It’s “${o[a]}”.`)+'<button class="btn" id="nx">Next</button>';await tap(['nx']);if(id!==session)return}
 finish(l,{score:Math.round(40+60*right/l.q.length),tip:`You got ${right} of ${l.q.length} right.`});
}
function finish(l,r,vs){
 const id=session,real=!finger||l.k==='learn',old=S.best[l.id]||0,st=starsOf(r.score);let got=0;
 if(real&&st){
  got=5+Math.round(r.score/10)+Math.max(0,st-starsOf(old))*5;S.pearls+=got;S.best[l.id]=Math.max(old,r.score);
  if(S.last===day())S.count++;else{S.streak=S.last===day(-1)?S.streak+1:1;S.last=day();S.count=1;S.days=[...S.days,day()].slice(-60)}
  save()}
 if(st&&real)chime();pg(1);micOff();
 const i=LESSONS.indexOf(l),nx=LESSONS[i+1];
 sheet(`<div class="bigstars" aria-label="${st} of 3 stars">${[0,1,2].map(k=>k<st?'<i>★</i>':'★').join('')}</div><div class="big">${r.score}</div><h1>${vs&&real?(r.score>vs.s?`You beat ${esc(vs.n)}!`:r.score===vs.s?`A tie with ${esc(vs.n)}!`:`${esc(vs.n)} is still ahead`):st===3?'Beautiful!':st===2?'Lovely singing':st===1?'You did it':'Nearly there'}</h1><p>${r.tip}</p>
 <p><b>${!real?'Finger mode, so this score isn’t saved.':st?`+${got} pearls${old&&r.score>old?`, and a new best (was ${old})`:''}`:'Score 35 to earn a star. Have another go.'}</b></p>
 ${recUrl&&l.k==='sing'?`<label for="au">Hear yourself back</label><audio id="au" controls src="${recUrl}"></audio>`:''}
 ${st&&real&&nx&&!vs?`<button class="btn" id="nx">Next: ${nx.t}</button>`:''}<button class="btn ${st&&real&&!vs?'soft':''}" id="ag">Try again</button>${real&&st&&l.k!=='learn'?`<button class="btn soft" id="ch">${vs?'Send my score back':'Challenge a friend'}</button>`:''}<button class="btn text" id="ok">Done</button>`);
 tap(['nx','ag','ch','ok']).then(a=>{if(id!==session)return;if(a==='nx'){leave();start(nx.id)}else if(a==='ag'){leave();start(l.id,vs)}else if(a==='ch')share(l.id,r.score);else leave()});
}

/* ---------- friend challenges: codes only, no accounts or server ---------- */
const enc=o=>'WS-'+btoa(unescape(encodeURIComponent([o.l,o.s,o.n].join('|')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function dec(t){try{const m=String(t).match(/WS-([\w-]+)/);if(!m)return null;const[l,s,...n]=decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))).split('|'),k=byId(l);if(!k||k.k==='learn'||!/^\d{1,3}$/.test(s)||+s>100)return null;return{l,s:+s,n:n.join('|').trim().slice(0,14)||'A friend'}}catch(e){return null}}
const hosted=location.protocol==='https:'&&!/claude|anthropic/.test(location.hostname);
function share(lid,score){
 const id=enter(),l=byId(lid),code=enc({l:lid,s:score,n:S.name||'A friend'}),msg=`I scored ${score} on “${l.t}” in Whalesong. Can you beat me? ${hosted?location.origin+location.pathname+'#'+code:'Code: '+code}`;pg(1);
 sheet(`${whale()}<h1>${score} to beat</h1><p>${l.t}. Your friend opens this in Whalesong and plays the same lesson.</p><div class="codebox" id="cd"></div><a class="btn" style="margin-top:14px" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">Send on WhatsApp</a><button class="btn soft" id="cp">Copy message</button><button class="btn text" id="ok">Done</button>`);
 $('#cd').textContent=code;$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(msg);toast('Copied')}catch(e){toast('Press and hold the code to copy it')}};
 $('#ok').onclick=()=>id===session&&leave();
}
function openCode(t){const f=dec(t);if(!f){toast('That code doesn’t look right. Paste all of it.');return}
 const i=S.friends.findIndex(x=>x.n===f.n&&x.l===f.l);if(i>=0)S.friends.splice(i,1);S.friends.unshift(f);S.friends=S.friends.slice(0,40);save();start(f.l,f)}

/* ---------- taps ---------- */
let sure=0;
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||b.closest('#play'))return;const d=b.dataset;
 if(d.tab){tab=d.tab;render();scrollTo(0,0)}
 else if(d.go){if(b.classList.contains('lock'))toast('Finish the lesson before this one first');else start(d.go)}
 else if(d.ch)share(d.ch,S.best[d.ch]);
 else if(d.vs)start(S.friends[d.vs].l,S.friends[d.vs]);
 else if(d.act==='code')openCode($('#codeIn').value);
 else if(d.act==='range'){const id=enter();if(await rangeTest(id)&&id===session){leave();toast('Range saved: '+nname(S.lo)+' to '+nname(S.hi))}}
 else if(d.act==='reset'){if(Date.now()-sure<4000){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}else{sure=Date.now();b.textContent='Tap again to clear everything'}}
});
document.addEventListener('input',e=>{if(e.target.id==='nick'){S.name=e.target.value.trim();save()}});
$('#quit').onclick=leave;
/* the install card appears or goes away; never redraw over a lesson or while typing */
addEventListener('install-change',()=>{if($('#play').hidden&&document.activeElement?.tagName!=='INPUT')render()});
addEventListener('install-done',()=>toast('Installed! Look for Humla on your home screen'));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&stream)leave()});
render();
if(/WS-/.test(location.hash)){const h=location.hash;try{history.replaceState(null,'',location.pathname)}catch(e){}openCode(h)}
window.__ws={yin,enc,dec};
}
