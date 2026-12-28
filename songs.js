/* ---------- songs: original words and tunes, free to change ----------
   Each word is written word@note/beats: note counts semitones above the home note, -/beats is a rest, and a
   word ending in - joins the next one. Every line is 8 beats (two bars) and ch gives one chord per bar:
   semitones above home, m for minor. */
const SONGS=[
{id:'beside',t:'Right beside you',about:'Friendship',feel:'Bouncy boy band pop',bpm:112,style:'pop',parts:{
v1:{t:'Verse 1',ch:['0 7','9m 5','0 7','5 7'],l:[
'Saw@4/1 you@4/.5 sit-@7/1 ting@4/.5 on@2/1 your@2/.5 own@4/.5 to-@2/.5 day@2/1.5 -/1',
'Pulled@4/1 a@4/.5 chair@9/1 up,@7/.5 had@4/1 no@5/.5 plan@9/.5 to@7/.5 stay@5/1.5 -/1',
'Shared@4/1 one@4/.5 ear-@7/1 phone,@4/.5 laughed@2/1 un-@2/.5 til@2/.5 we@4/.5 cried@7/1.5 -/1',
'Now@9/1 there’s@9/.5 al-@9/1 ways@7/.5 some-@5/1 one@7/.5 by@7/.5 my@9/.5 side@11/1.5 -/1']},
c:{t:'Chorus',ch:['0 7','9m 5','0 7','5 0'],l:[
'I’ll@7/.5 be@9/.5 right@12/1.5 be-@11/.5 side@9/.5 you,@7/.5 right@7/1 be-@7/.5 side@9/.5 you@11/1 -/1',
'When@9/.5 the@9/.5 rain@12/1.5 comes@9/.5 down@9/1 and@5/.5 when@9/.5 it’s@9/.5 blue@9/1.5 -/1',
'Turn@7/.5 the@9/.5 mu-@12/1.5 sic@11/.5 up@7/1 and@7/.5 we’ll@9/.5 get@9/.5 through@11/1.5 -/1',
'You@9/.5 look@9/.5 out@9/1 for@7/.5 me,@5/1.5 I@4/.5 look@5/.5 out@4/.5 for@2/.5 you@0/2']},
v2:{t:'Verse 2',ch:['0 7','9m 5','0 7','5 7'],l:[
'Passed@4/1 me@4/.5 notes@7/1 when@4/.5 I@2/1 for-@2/.5 got@4/.5 my@2/.5 lines@2/1.5 -/1',
'Saved@4/1 my@4/.5 seat@9/1 a-@7/.5 bout@4/1 a@5/.5 hun-@9/.5 dred@7/.5 times@5/1.5 -/1',
'Does-@4/1 n’t@4/.5 mat-@7/1 ter@4/.5 if@2/1 we@2/.5 win@2/.5 or@4/.5 fall@7/1.5 -/1',
'With@9/1 you@9/.5 here@9/1 I@7/.5 feel@5/1 like@7/.5 ten@7/.5 feet@9/.5 tall@11/1.5 -/1']}}},
{id:'kitchen',t:'Kitchen floor',about:'Dancing',feel:'Funky dance pop',bpm:108,style:'funk',parts:{
v1:{t:'Verse 1',ch:['0m 0m','5m 0m','0m 0m','8 10'],l:[
'Socks@0/.5 on,@3/1 -/.5 lights@0/.5 low,@3/1 -/.5 turn@5/.5 it@5/.5 up@3/1 hoo!@12/.5 -/1.5',
'Wood-@5/.5 en@5/.5 spoon’s@8/1 my@7/.5 mi-@5/.5 cro-@5/1 phone@3/1.5 -/.5 hoo!@12/.5 -/1.5',
'Slide@0/.5 left,@3/1 -/.5 slide@0/.5 right,@3/1 -/.5 don’t@5/.5 you@5/.5 stop@7/1 -/2',
'Till@8/.5 the@8/.5 neigh-@8/1 bours@7/.5 come@5/1.5 and@7/.5 knock@10/1.5 -/2']},
c:{t:'Chorus',ch:['8 10','0m 0m','8 10','0m 0m'],l:[
'Dance,@12/1 dance,@12/1 all@8/.5 a-@8/.5 cross@7/.5 the@5/.5 kit-@7/1 chen@7/.5 floor@10/1.5 -/1',
'Spin@12/.5 a-@12/.5 round@10/1 and@7/.5 ask@10/1 for@7/.5 more@7/2 -/2',
'Dance,@12/1 dance,@12/1 shake@8/.5 un-@8/.5 til@7/.5 the@5/.5 pic-@7/1 tures@7/.5 fall@10/1.5 -/1',
'No-@12/.5 bo-@12/.5 dy’s@10/.5 watch-@7/1 ing@5/.5 us@3/1 at@5/.5 all@0/2 -/1.5']},
v2:{t:'Verse 2',ch:['0m 0m','5m 0m','0m 0m','8 10'],l:[
'Dad@0/.5 moves,@3/1 -/.5 big@0/.5 grin,@3/1 -/.5 out@5/.5 of@5/.5 time@3/1 hoo!@12/.5 -/1.5',
'E-@5/.5 ven@5/.5 dogs@8/1 can@7/.5 join@5/.5 the@5/1 line@3/1.5 -/.5 hoo!@12/.5 -/1.5',
'Heel,@0/.5 toe,@3/1 -/.5 jump@0/.5 back,@3/1 -/.5 count@5/.5 to@5/.5 four@7/1 -/2',
'Then@8/.5 we@8/.5 do@8/1 it@7/.5 all@5/1.5 once@7/.5 more@10/1.5 -/2']}}},
{id:'paper',t:'Paper stars',about:'Dreams',feel:'Slow ballad with a big finish',bpm:76,style:'ballad',parts:{
v1:{t:'Verse 1',ch:['0 9m','5 7','0 9m','5 7'],l:[
'Pa-@4/1 per@4/.5 stars@7/1.5 a-@5/.5 bove@4/.5 my@4/1 bed@0/2 -/1',
'Lit-@5/1 tle@5/.5 dreams@9/1.5 I@7/.5 nev-@5/.5 er@4/1 said@2/2 -/1',
'Write@4/1 them@4/.5 down@7/1.5 and@5/.5 fold@4/.5 them@4/1 small@9/2 -/1',
'One@9/1 day@9/.5 I@7/1.5 will@5/.5 chase@7/.5 them@9/1 all@11/2 -/1']},
c:{t:'Chorus',ch:['5 7','0 9m','5 7','0 0'],l:[
'So@7/.5 I’ll@9/.5 fly@12/3 high-@11/1 er@9/.5 than@7/.5 roof-@7/1 tops@9/1',
'With@7/.5 a@7/.5 heart@7/1.5 that’s@5/.5 wide@4/1 a-@4/1 wake@4/2 -/1',
'Let@7/.5 me@9/.5 try@12/3 ev-@11/1 ery@9/.5 road@7/.5 I@7/1 take@9/1',
'Till@4/.5 the@5/.5 morn-@7/1 ing@7/.5 finds@9/1 me@11/.5 there@12/3 -/1']},
v2:{t:'Verse 2',ch:['0 9m','5 7','0 9m','5 7'],l:[
'If@4/1 I@4/.5 stum-@7/1.5 ble,@5/.5 that’s@4/.5 o-@4/1 kay@0/2 -/1',
'I@5/1 can@5/.5 learn@9/1.5 a-@7/.5 no-@5/.5 ther@4/1 way@2/2 -/1',
'Hold@4/1 my@4/.5 breath@7/1.5 and@5/.5 count@4/.5 to@4/1 three@9/2 -/1',
'There’s@9/1 a@9/.5 sky@7/1.5 that’s@5/.5 meant@7/.5 for@9/1 me@11/2 -/1']}}}
];
const ORDER=['v1','c','v2','c'];
ic.mic='<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>';

/* ---------- the Sing page ---------- */
function vSongs(){const best=S.songs||{};
 return`<div class="page"><div class="wrap"><h1>Sing</h1><p>Learn a song line by line, then sing it with the band.</p>
 ${SONGS.map(s=>{const b=best[s.id]||0,n=starsOf(b);return`<button class="song ${s.style}" data-song="${s.id}"><small>${s.about}</small><b>${s.t}</b><span>${s.feel}</span><i>${n?'★'.repeat(n)+'☆'.repeat(3-n)+' Best '+b:'Not sung yet'}</i></button>`}).join('')}
 <h2>Free swim</h2><p>Play any song you love on another phone, a TV or a computer and sing along. Humla follows your voice, and afterwards you see your highest and lowest notes.</p><button class="btn" data-swim="1">Dive in</button></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-song],[data-swim]');if(b)b.dataset.song?songMenu(b.dataset.song):swim()});

const songTime=s=>60/s.bpm;
/* lines -> notes with start times in seconds */
function build(s,lines,home){const bt=songTime(s);let t=0;const notes=[],text=[];
 lines.forEach((l,i)=>{const words=[];let at=t;for(const x of l.split(' ')){const[h,d]=x.split('/'),dur=+d*bt;if(h!=='-'){const[w,p]=h.split('@');notes.push({m:home+ +p,t:at,d:dur,line:i,k:words.length});words.push(w)}at+=dur}
  text.push(words);t+=8*bt});return{notes,text,len:t}}
const songHome=()=>Math.round(S.lo+(S.hi-S.lo-12)/2);
const lyric=(ws,k=-1)=>ws.map((w,i)=>`<span class="${i===k?'on':i<k?'was':''}">${esc(w.replace(/-$/,''))}</span>${/-$/.test(w)?'':' '}`).join('');

async function songMenu(sid){
 const s=SONGS.find(x=>x.id===sid),id=enter();
 if(!S.name&&!await welcome(id))return;if(!S.lo&&!await rangeTest(id))return;
 const row=(k,t)=>`<button class="btn soft" id="${k}">${t}</button>`;
 sheet(`<h1>${s.t}</h1><p>${s.feel}, about ${s.about.toLowerCase()}.</p>${row('v1','Learn verse 1')}${row('c','Learn the chorus')}${row('v2','Learn verse 2')}<button class="btn" id="all">Sing the whole song</button>
 <label class="tick"><input type="checkbox" id="gd" ${S.guide?'checked':''}> Play the tune softly while I sing</label><p><small>For the whole song, wear earphones so the microphone hears you and not the band. Ones with a wire work best.</small></p><button class="btn text" id="ok">Back</button>`);
 body.querySelector('#gd').onchange=e=>{S.guide=e.target.checked;save()};
 const a=await tap(['v1','c','v2','all','ok']);if(id!==session)return;if(a==='ok')return leave();
 if(!await needMic(id))return;startRec();
 const r=a==='all'?await perform(s,id):await rehearse(s,a,id);if(id!==session||!r)return;
 await stopRec();if(id!==session)return;songDone(s,a,r);
}
function practised(p){S.pearls+=p;if(S.last===day())S.count++;else{S.streak=S.last===day(-1)?S.streak+1:1;S.last=day();S.count=1;S.days=[...S.days,day()].slice(-60)}save()}
function songDone(s,a,r){
 const id=session,real=!finger,st=starsOf(r.score),old=(S.songs||{})[s.id]||0,all=a==='all';let got=0;
 if(real&&st){got=(all?15:5)+Math.round(r.score/10);if(all)S.songs={...S.songs,[s.id]:Math.max(old,r.score)};practised(got);chime()}pg(1);micOff();
 const nx=all?'':a==='v1'?'c':a==='c'?'v2':'all';
 sheet(`<div class="bigstars" aria-label="${st} of 3 stars">${[0,1,2].map(k=>k<st?'<i>★</i>':'★').join('')}</div><div class="big">${r.score}</div><h1>${all?(st===3?'What a show!':st===2?'The crowd loved it':st===1?'You made it through!':'Nearly there'):st>1?'You’ve got this part':st?'Good start':'Try that part again'}</h1><p>${r.tip}</p>
 <p><b>${!real?'Finger mode, so this score isn’t saved.':st?`+${got} pearls${all&&old&&r.score>old?`, and a new best (was ${old})`:''}`:'Score 35 to earn a star.'}</b></p>${recUrl?`<label for="au">Hear yourself back</label><audio id="au" controls src="${recUrl}"></audio>`:''}
 <button class="btn" id="mn">${nx==='all'?'Now the whole song':nx?'Pick the next part':'Back to the song'}</button><button class="btn text" id="ok">Done</button>`);
 tap(['mn','ok']).then(x=>{if(id!==session)return;leave();if(x==='mn')songMenu(s.id)});
}

/* ---------- the band ---------- */
let noise;
function band(level){
 const out=ac.createDynamicsCompressor(),g=ac.createGain();g.gain.value=level;g.connect(out);out.connect(ac.destination);
 if(!noise){noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const env=(at,v,dur)=>{const e=ac.createGain();e.gain.setValueAtTime(.0001,at);e.gain.linearRampToValueAtTime(v,at+.008);e.gain.exponentialRampToValueAtTime(.0008,at+dur);e.connect(g);return e};
 const osc=(ty,m,at,dur,v,slide)=>{const o=ac.createOscillator(),f=440*2**((m-69)/12);o.type=ty;o.frequency.setValueAtTime(f,at);if(slide)o.frequency.exponentialRampToValueAtTime(slide,at+.1);o.connect(env(at,v,dur));o.start(at);o.stop(at+dur+.03);live.push(o)};
 const hiss=(at,dur,v,hz)=>{const n=ac.createBufferSource(),f=ac.createBiquadFilter();n.buffer=noise;f.type='highpass';f.frequency.value=hz;n.connect(f);f.connect(env(at,v,dur));n.start(at,Math.random()*.5);n.stop(at+dur+.03);live.push(n)};
 const kick=at=>osc('sine',55,at,.22,.9,45),snare=(at,v=.4)=>{hiss(at,.16,v,1500);osc('triangle',52,at,.09,v*.6)},hat=(at,v=.12)=>hiss(at,.05,v,7000);
 const near=(m,lo)=>lo+(((m-lo)%12)+12)%12;
 return{click:at=>osc('square',84,at,.04,.12),
  tune:(m,at,d,v)=>{osc('triangle',m,at,d*.95,v);osc('sine',m+12,at,d*.7,v*.25)},
  bar(s,ch,home,at,big){const b=songTime(s),mi=/m$/.test(ch),root=home+parseInt(ch),bs=near(root,33),c=[0,mi?3:4,7].map(x=>near(root+x,52));
   const stab=(x,d,v)=>c.forEach(m=>osc('triangle',m,at+x*b,d*b,v));
   if(s.style==='pop'){[0,2].forEach(x=>kick(at+x*b));if(big)kick(at+2.5*b);[1,3].forEach(x=>snare(at+x*b));for(let x=0;x<4;x+=.5)hat(at+x*b,x%1?.14:.08);[0,1.5,2,3].forEach(x=>osc('sawtooth',bs,at+x*b,.45*b,.16));stab(0,1.4,.12);stab(1.5,1,.1);stab(3,.8,.08);if(big)for(let x=0;x<4;x+=.5)osc('sine',c[(x*2)%3]+12,at+x*b,.3*b,.07)}
   else if(s.style==='funk'){[0,1.75,2.5].forEach(x=>kick(at+x*b));[1,3].forEach(x=>snare(at+x*b,.45));for(let x=0;x<4;x+=.25)hat(at+x*b,x%.5?.05:.13);[[0,0],[.75,0],[1.5,12],[2.5,0],[3,10],[3.5,12]].forEach(([x,n])=>osc('sawtooth',bs+n,at+x*b,.3*b,.2));[.5,1.25,2.75].forEach(x=>stab(x,.22,big?.15:.11))}
   else{for(let x=0;x<4;x+=.5)osc('triangle',c[[0,1,2,1][(x*2)%4]]+(x>=2&&big?12:0),at+x*b,1.2*b,.13);stab(0,4,.05);osc('sine',bs+12,at,3.6*b,.3);if(big){kick(at);kick(at+2.5*b);snare(at+2*b,.22);for(let x=0;x<4;x++)hat(at+x*b,.07)}}}};
}

/* ---------- playing a stretch of song ---------- */
/* Score what was heard against the notes, trying a few sound delays: wireless earphones can lag by a third of a second */
function judge(heard,notes,lag){let i=0,sum=0,tot=0;
 for(const n of notes){const a=n.t+lag+Math.min(.1,n.d*.3),z=n.t+lag+n.d;let c=0,k=0,v=0;while(i<heard.length&&heard[i][0]<a)i++;
  for(let j=i;j<heard.length&&heard[j][0]<z;j++){k++;const p=heard[j][1];if(p!=null){v++;const o=Math.abs((((p-n.m+6)%12)+12)%12-6);c+=o<=.6?1:o<=1.1?.5:0}}
  n.v=k?v/k:0;n.q=k?Math.min(1,c/k/.7):0;sum+=n.q*n.d;tot+=n.d}return tot?sum/tot:0}
function bestLag(heard,notes){let b=[-1,.09];for(let l=.03;l<=.48;l+=.03){const q=judge(heard,notes,l);if(q>b[0]+.004)b=[q,l]}return b[1]}
function stretch({id,b,t0,listen,view,lag,onbar,prog,all}){
 const{g,fit}=view,{notes,text,len}=b,lo=Math.min(...all.map(n=>n.m))-4,hi=Math.max(...all.map(n=>n.m))+4,heard=[];let sm=null,p=null,lastP=0,shown='',learnt=-1,L=lag;const trail=[];
 return new Promise(done=>{const frame=()=>{
  if(id!==session)return done(null);
  const t=ac.currentTime-t0,[w,h]=fit(),px=view.px,nx=w*.3,Y=m=>h-44-(m-lo)/(hi-lo)*(h-88),bh=clamp((h-88)/(hi-lo)*1.25,16,40);
  onbar?.(t);
  const tm=listen||finger?t:t-L,cur=notes.find(n=>tm>=n.t&&tm<n.t+n.d),near=cur||notes.find(n=>n.t>tm)||notes.at(-1);
  if(listen)p=cur?cur.m:null;else if(finger)p=fy==null?null:lo+(h-44-fy*h)/(h-88)*(hi-lo);
  else if(performance.now()-lastP>26){lastP=performance.now();p=pitch();if(t>-.3)heard.push([t,p])}
  if(finger&&!listen)heard.push([t+.09,p]);
  const sp=p==null?null:near.m+((((p-near.m+6)%12)+12)%12-6);if(sp!=null)sm=sm==null?sp:sm+(sp-sm)*.45;
  const li=clamp(Math.floor((t+.25)/(len/text.length)),0,text.length-1),now=notes.filter(n=>n.line===li&&n.t<=t+.03).at(-1),key=li+':'+(now?now.k:-1);
  if(key!==shown){shown=key;cap.hidden=false;cap.innerHTML=`<div class="ly">${lyric(text[li],now?now.k:-1)}</div><small>${t<0?(listen?'Listen first':'Get ready to sing'):text[li+1]?lyric(text[li+1]):listen?'Listen':'Your turn'}</small>`;
   if(!listen&&!finger&&li>learnt&&li>0){learnt=li;const past=notes.filter(n=>n.line<li&&n.line>=li-3);L=bestLag(heard,past)}}
  sea(g,w,h,ac.currentTime);g.lineCap='round';
  for(const n of notes){const x=nx+(n.t-t)*px+bh/2,x2=nx+(n.t+n.d-t)*px-bh/2-3;if(x2<-60||x>w+60)continue;
   if(!listen&&tm>n.t+n.d&&!n.s){n.s=1;judge(heard,[n],L);n.hit=n.q>.5}
   g.beginPath();g.moveTo(x,Y(n.m));g.lineTo(Math.max(x+.1,x2),Y(n.m));g.lineWidth=bh;g.strokeStyle=n===cur||(n.s&&n.hit)?'#ffd45c':n.s?'rgba(255,255,255,.4)':'#f6f3ff';g.stroke()}
  if(sp!=null)trail.push([t,sm]);while(trail.length&&trail[0][0]<t-2)trail.shift();
  g.fillStyle='#ff7fc0';for(const[a,m]of trail){const x=nx+(a-t)*px;if(x>0){g.globalAlpha=clamp(1+(a-t)/2,0,1);g.beginPath();g.arc(x,Y(m),4,0,7);g.fill()}}g.globalAlpha=1;
  const wy=Y(clamp(sm??near.m,lo-1,hi+1));if(!listen&&cur&&sp!=null&&Math.abs(sp-cur.m)<=.6){g.strokeStyle='#ffd45c';g.lineWidth=4;g.beginPath();g.arc(nx-8,wy,44,0,7);g.stroke()}
  if(wImg.complete)g.drawImage(wImg,nx-52,wy-32,90,61);
  if(!listen&&t<0){g.fillStyle='#fff';g.font='800 64px Poppins,sans-serif';g.textAlign='center';g.fillText(clamp(Math.ceil(-t/view.beat),1,4),w/2,84)}
  prog(clamp(t/len,0,1));t>len+(listen?.1:.5)?done(heard):requestAnimationFrame(frame)};frame()});
}
function songTip(ns){const miss=ns.filter(n=>n.q<.5).length/ns.length,H=ns.filter(n=>n.d>.7);const long=H.length?H.filter(n=>n.q<.6).length/H.length:0;
 return ns.reduce((a,n)=>a+n.v,0)/ns.length<.3?'I could hardly hear you. Sing a bit louder, or hold the phone closer.':miss>.55?'I heard you clearly, but a lot of notes were off the tune. Learn it line by line first, then try again.':miss<.12?'Right on the tune almost all the way through.':long>.4?'The long notes slipped a little. Take a bigger breath before each line.':'You’ve got the shape of it. The quick notes need a little more practice.'}
async function rehearse(s,part,id){
 const v={...canvas(),px:80/songTime(s),beat:songTime(s)},P=s.parts[part],home=songHome(),done=[],all=build(s,P.l,home).notes;let lag=.09;
 for(let i=0;i<P.l.length;i++)for(const listen of[true,false]){
  const b=build(s,[P.l[i]],home),bt=v.beat,t0=ac.currentTime+(listen?1:Math.max(1.5,3*bt));
  if(listen){const k=band(.5);b.notes.forEach(n=>k.tune(n.m,t0+n.t,n.d,.5));P.ch[i].split(' ').forEach((c,j)=>k.bar(s,c,home,t0+j*4*bt,part==='c'))}
  window.__song={t0,b,listen};
  const heard=await stretch({id,b,t0,listen,view:v,lag,all,prog:x=>pg((i+(listen?0:.5)+x/2)/P.l.length)});if(id!==session||!heard)return null;
  if(!listen){if(!finger)lag=bestLag(heard,b.notes);judge(heard,b.notes,lag);done.push(...b.notes)}
 }
 return total(done);
}
const total=ns=>({score:Math.round(100*ns.reduce((a,n)=>a+n.q*n.d,0)/ns.reduce((a,n)=>a+n.d,0)),tip:songTip(ns)});
async function perform(s,id){
 const bt=songTime(s),v={...canvas(),px:80/bt,beat:bt},home=songHome(),b=build(s,ORDER.flatMap(p=>s.parts[p].l),home),ch=ORDER.flatMap(p=>s.parts[p].ch.flatMap(x=>x.split(' ').map(c=>[c,p==='c']))),k=band(.45),t0=ac.currentTime+.3+4*bt;
 for(let i=0;i<4;i++)k.click(t0-(4-i)*bt);
 let bar=0;const onbar=t=>{while(bar<ch.length&&bar*4*bt<t+1.2){const at=t0+bar*4*bt;k.bar(s,ch[bar][0],home,at,ch[bar][1]);if(S.guide)b.notes.filter(n=>Math.floor(n.t/(4*bt)+1e-6)===bar).forEach(n=>k.tune(n.m,t0+n.t,n.d,.16));bar++}if(bar===ch.length){k.bar({...s,style:'ballad'},s.parts.c.ch[3].split(' ')[1],home,t0+b.len,false);bar++}};
 window.__song={t0,b};
 const heard=await stretch({id,b,t0,view:v,lag:clamp(.09+(ac.outputLatency||0),.09,.4),onbar,all:b.notes,prog:pg});if(id!==session||!heard)return null;
 judge(heard,b.notes,finger?.09:bestLag(heard,b.notes));return total(b.notes);
}

/* ---------- free swim ---------- */
async function swim(){
 const id=enter();
 if(!S.name&&!await welcome(id))return;
 sheet(`${whale()}<h1>Free swim</h1><p>Start your song on another phone, a TV or a computer, and listen through earphones if you can. Then sing along.</p><p><small>I only follow your voice. I don’t know the song, so there’s no score.</small></p><button class="btn" id="go">I’m ready</button>`);
 await tap(['go']);if(id!==session||!await needMic(id))return;
 if(finger){leave();toast('Free swim needs the microphone');return}
 startRec();const{g,fit}=canvas(),t0=ac.currentTime,heard=[],trail=[];let sm=null,p=null,lastP=0,shown='',stop=false,mid=((S.lo||55)+(S.hi||72))/2;
 cap.hidden=false;cap.innerHTML='<div class="ly" id="nt">Sing!</div><button class="btn" id="st">I’m done</button>';cap.querySelector('#st').onclick=()=>stop=true;
 await new Promise(done=>{const f=()=>{if(id!==session||stop||ac.currentTime-t0>600)return done();const t=ac.currentTime-t0,[w,h]=fit();
  if(performance.now()-lastP>28){lastP=performance.now();p=pitch();heard.push([t,p]);const n=p==null?'…':nname(p);if(n!==shown){shown=n;cap.querySelector('#nt').textContent=n}}
  if(p!=null){sm=sm==null||Math.abs(p-sm)>7?p:sm+(p-sm)*.45;trail.push([t,sm]);if(Math.abs(sm-mid)>9)mid+=(sm-mid)*.03}while(trail.length&&trail[0][0]<t-3)trail.shift();
  const Y=m=>h/2-(m-mid)/28*(h-80);sea(g,w,h,ac.currentTime);const nx=w*.6;
  g.fillStyle='#ffd45c';for(const[a,m]of trail){const x=nx+(a-t)*110;if(x>0){g.globalAlpha=clamp(1+(a-t)/3,0,1);g.beginPath();g.arc(x,Y(m),6,0,7);g.fill()}}g.globalAlpha=1;
  if(wImg.complete)g.drawImage(wImg,nx-60,Y(clamp(sm??mid,mid-14,mid+14))-40,120,81);
  g.fillStyle='#fff';g.font='800 22px Poppins,sans-serif';g.textAlign='center';g.fillText(Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'),w/2,36);requestAnimationFrame(f)};f()});
 if(id!==session)return;await stopRec();if(id!==session)return;swimDone(heard);
}
/* a note counts once it is held within about half a semitone for a fifth of a second */
function swimStats(h){const held=[];let run=[],longest=0,sung=0;const end=()=>{if(run.length>4){const d=run.at(-1)[0]-run[0][0];if(d>.2){held.push({m:run.map(x=>x[1]).sort((a,b)=>a-b)[run.length>>1],d});longest=Math.max(longest,d)}}run=[]};
 h.forEach(([t,p],i)=>{if(p==null)return end();if(i)sung+=Math.min(.1,t-h[i-1][0]);if(run.length&&Math.abs(p-run.reduce((a,x)=>a+x[1],0)/run.length)>.6)end();run.push([t,p])});end();
 const ms=held.map(x=>x.m).sort((a,b)=>a-b),st=held.reduce((a,x)=>a+x.d,0);return{sung,longest,lo:ms[Math.floor(ms.length*.03)],hi:ms[Math.ceil(ms.length*.97)-1],steady:sung?Math.round(Math.min(1,st/sung)*100):0}}
function swimDone(h){const id=session,r=swimStats(h);micOff();pg(1);let got=0;if(r.sung>=20){got=Math.min(30,5+Math.round(r.sung/10));practised(got);chime()}
 sheet(r.lo==null?`${whale()}<h1>I didn’t hear any singing</h1><p>Hold the phone a bit closer and try again.</p><button class="btn" id="ag">Try again</button><button class="btn text" id="ok">Done</button>`:
 `${whale()}<h1>Lovely swim!</h1><dl class="facts"><div><dt>Lowest note</dt><dd>${nname(r.lo)}</dd></div><div><dt>Highest note</dt><dd>${nname(r.hi)}</dd></div><div><dt>Longest note</dt><dd>${r.longest.toFixed(1)} s</dd></div><div><dt>Steady singing</dt><dd>${r.steady}%</dd></div></dl><p><b>${got?`+${got} pearls for ${Math.round(r.sung)} seconds of singing`:'Sing for 20 seconds or more to earn pearls.'}</b></p>${recUrl?`<label for="au">Hear yourself back</label><audio id="au" controls src="${recUrl}"></audio>`:''}<button class="btn" id="ag">Swim again</button><button class="btn text" id="ok">Done</button>`);
 tap(['ag','ok']).then(a=>{if(id!==session)return;leave();if(a==='ag')swim()})}
