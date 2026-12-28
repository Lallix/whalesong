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
 sheet(`${whale()}<h1>${l.t}</h1>${vs?`<p><b>${esc(vs.n)} scored ${vs.s}. Can you beat it?</b></p>`:''}<p>${l.tip}</p><p><small>${l.k==='sing'?'First you listen, then it’s your turn. '+(['','One','Two','Three','Four','Five'][ROUNDS]||ROUNDS)+' rounds.':l.puffs?`Two tries, ${l.goal} puffs each.`:`Two tries. The goal is ${l.goal} seconds.`}</small></p><button class="btn" id="go">I’m ready</button>`);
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
function homeNote(l){const st=l.n.flatMap(n=>n[2]!=null?[n[0],n[2]]:[n[0]]),span=Math.max(...st),room=S.hi-S.lo-span-Math.max(...KEYS);return Math.round(S.lo+room/2)}
async function sing(l,id){
 const{g,fit}=canvas(),home=homeNote(l);say('Listen first');fit();
 const all=[];let sm=null;
 for(let r=0;r<ROUNDS;r++){
  let at=0;const notes=l.n.map(([s,b,e],i)=>{const n={w:l.w?l.w[i]:e!=null?'':l.v,a:home+KEYS[r]+s,b:home+KEYS[r]+(e??s),t:at,d:b*l.s,glide:e!=null,ok:0,n:0,dev:[]};at+=n.d;return n});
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
    let off=cur&&sp!=null?sp-tgt(cur):null;
    if(off!=null&&cur.glide&&mode==='sing'){/* on a slide, anywhere the target was or is about to be counts, so sound delay isn't marked wrong */
     const at=x=>cur.a+(cur.b-cur.a)*clamp((tm+x-cur.t)/cur.d,0,1),p1=at(-.35),p2=at(.2),l1=Math.min(p1,p2),h1=Math.max(p1,p2);off=sp>h1?sp-h1:sp<l1?sp-l1:0}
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
  if(l.puffs){let gap=1;await loop(l.goal+1,`Puff! ${l.goal} short “ss”`,finger?'Finger mode: tap the screen':'Leave a tiny gap after each one',t=>{const dt=t-prev;prev=t;const a=finger?fy!=null:rms()>th;if(a){if(gap>.07)held++;gap=0}else gap+=dt;pg((r+clamp(held/l.goal,0,1))/2);return{fill:a?1:.3,arc:held/l.goal,txt:held+' of '+l.goal,end:held>=l.goal||(held&&gap>2)}})}
  else await loop(l.goal+8,'Now “sss”, soft and even',finger?'Finger mode: press and hold the screen':`Aim for ${l.goal} seconds`,t=>{const dt=t-prev;prev=t;const a=finger?fy!=null:rms()>th;
   if(a){on=true;held+=dt+quiet;quiet=0}else if(on)quiet+=dt;
   pg((r+clamp(held/l.goal,0,1))/2);
   return{fill:1-held/l.goal,arc:held/l.goal,txt:held.toFixed(1)+' s',end:held>=l.goal||(on&&quiet>.45)||(!on&&t>6)}});
  if(id!==session)return null;best.push(Math.min(held,l.goal));
  if(r===0){await loop(2.5,best[0]>=l.goal?'You made it!':l.puffs?`${best[0]} puffs`:`${best[0].toFixed(1)} seconds`,'Breathe normally. One more coming up.',()=>({fill:.4}));if(id!==session)return null}
 }
 const b=Math.max(...best);if(l.puffs)return{score:Math.round(b/l.goal*100),tip:b>=l.goal?l.goal+' crisp puffs. That bounce helps you sing fast notes cleanly.':'I counted '+b+'. Leave a clear little silence between puffs so I can tell them apart.'};return{score:Math.round(b/l.goal*100),tip:b>=l.goal?`A full ${l.goal} seconds. That steady air is what holds long notes up.`:b<1?'I didn’t catch your “sss”. Hold the phone closer and try once more.':`Your best was ${b.toFixed(1)} seconds. Let out less air at the start and it will last longer.`};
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
