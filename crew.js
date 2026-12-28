/* ---------- crew: a private scoreboard that updates by itself ----------
   Sends only a nickname, scores and streak. The database has no open tables: every call goes through a ws_ function
   that checks this phone's own key, so the public key below can't read anyone's scores. */
const CREW_URL='https://wjufykqzqijrsvqndrny.supabase.co/rest/v1/rpc/',CREW_KEY='sb_publishable_OW-RGpvxzcNXNcre3p9wyQ_ErFy79hD',CKEY='whalesong.crew';
let C=null,board=null,crewState='',sentSig='',sentAt=0,busy=false;
try{C=JSON.parse(localStorage.getItem(CKEY)||'null');if(C)board=C.board||null}catch(e){}
const keepCrew=()=>{try{C?localStorage.setItem(CKEY,JSON.stringify({...C,board})):localStorage.removeItem(CKEY)}catch(e){}};
async function rpc(fn,args){const r=await fetch(CREW_URL+fn,{method:'POST',headers:{apikey:CREW_KEY,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(12000)});if(!r.ok)throw new Error('http '+r.status);return r.json()}

/* pearls this week = pearls now minus pearls when the week began */
const monday=()=>day(-((new Date().getDay()+6)%7));
function weekPearls(){const m=monday();if(S.wk!==m||S.wkBase==null||S.wkBase>S.pearls){S.wk=m;S.wkBase=S.pearls;save()}return S.pearls-S.wkBase}
function myData(){const best={};for(const l of LESSONS)if(l.k!=='learn'&&S.best[l.id])best[l.id]=S.best[l.id];for(const[k,v]of Object.entries(S.songs||{}))best['song_'+k]=v;
 return{nick:S.name,week:monday(),pearls:weekPearls(),streak:streak(),last:S.last,stars:LESSONS.reduce((n,l)=>n+starsOf(S.best[l.id]||0),0)+Object.values(S.songs||{}).reduce((n,v)=>n+starsOf(v),0),best}}
async function sync(force){
 weekPearls();if(!C||busy)return;const data=myData(),sig=JSON.stringify(data);if(!force&&sig===sentSig&&Date.now()-sentAt<25000)return;
 busy=true;const mine=C.member;
 try{const r=await rpc('ws_sync',{member:C.member,secret:C.secret,data});if(!C||C.member!==mine)return;
  if(r.error==='gone'){C=null;board=null;crewState='gone'}else if(!r.error){board=r;sentSig=sig;sentAt=Date.now();crewState=''}else crewState='offline';keepCrew()}
 catch(e){crewState='offline'}finally{busy=false;paintCrew()}
}
const paintCrew=()=>{const b=$('#crewBox');if(b)b.innerHTML=crewCard()};
const ago=d=>!d?'Not started yet':d===day()||d>day()?'Sang today':d===day(-1)?'Sang yesterday':'Last sang '+new Date(d+'T12:00').toLocaleDateString('en-ZA',{day:'numeric',month:'short'});
const ranked=()=>[...board.crew].sort((a,b)=>b.pearls-a.pearls||b.stars-a.stars);
function crewCard(){
 if(!C)return`<h1>Your crew</h1>${crewState==='gone'?'<p><b>You’re not in that crew any more.</b> Your own scores are still here.</p>':''}<p>Start a crew and invite your friends. Everyone’s scores then update by themselves, with a new race every Monday.</p><button class="btn" data-crew="make">Start a crew</button><h2>Got an invite?</h2><p>Tap the link your friend sent, or paste it here.</p><input id="inv" aria-label="Crew invite" autocomplete="off" autocapitalize="off" placeholder="Paste the invite"><button class="btn soft" data-crew="join">Join</button>`;
 if(!board)return`<h1>Your crew</h1><p>${crewState==='offline'?'I can’t reach the scoreboard right now. Check your internet and try again.':'Fetching the scoreboard…'}</p>${crewState?'<button class="btn" data-crew="again">Try again</button>':''}`;
 const r=ranked();
 return`<h1>This week’s race</h1><p>Pearls earned since Monday. Tap a name to compare scores.</p><div class="race">${r.map(m=>`<button data-crew="see" data-id="${esc(m.id)}" class="${m.me?'me':''}"><i>${m.pearls?r.filter(x=>x.pearls>m.pearls).length+1:'–'}</i><b>${esc(m.nick)}${m.me?' (you)':''}<small>${m.streak} day streak, ${m.stars} stars<br>${ago(m.last)}</small></b><span>${m.pearls}<small>pearls</small></span></button>`).join('')}</div>
 ${crewState==='offline'?'<p><small>Offline, so this may be out of date.</small></p>':''}${r.length<12?`<button class="btn" data-crew="invite">Invite a friend</button>`:''}<button class="btn text" data-crew="manage">Crew settings</button>`;
}
const songOf=k=>SONGS.find(s=>'song_'+s.id===k),titleOf=k=>k.startsWith('song_')?songOf(k)?.t:byId(k)?.t;
function seeMember(mid){
 const m=board.crew.find(x=>x.id===mid);if(!m)return;const id=enter(),mine=myData().best;pg(1);
 const ks=[...LESSONS.map(l=>l.id),...SONGS.map(s=>'song_'+s.id)].filter(k=>m.best[k]&&titleOf(k));
 sheet(`<h1>${esc(m.nick)}</h1><p>${m.streak} day streak, ${m.stars} stars, ${m.pearls} pearls this week</p>${ks.length?(m.me?'':'<p><small>Your best is first, then theirs.</small></p>')+ks.map(k=>`<div class="row"><b>${titleOf(k)}</b><span>${m.me?m.best[k]:`${mine[k]||'–'} : ${+m.best[k]}`}</span>${m.me?'<i></i>':`<button class="again" data-k="${k}">Play</button>`}</div>`).join(''):'<p>No scores yet.</p>'}<button class="btn" id="ok">Done</button>`);
 body.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(id!==session)return;const k=b.dataset.k;leave();k.startsWith('song_')?songMenu(k.slice(5)):start(k,{n:m.nick,s:+m.best[k]})});
 tap(['ok']).then(()=>id===session&&leave());
}
async function named(id){if(!S.name)return welcome(id);return true}
async function makeCrew(code){
 const id=enter();if(!await named(id))return;
 sheet(`${whale()}<h1>${code?'Join this crew?':'Start a crew'}</h1><p>The crew will see your nickname <b>${esc(S.name)}</b>, your scores, stars, pearls and streak. Nobody can hear you sing, and there’s no chat.</p><p><b>Ask a parent first,</b> and use a nickname, not your full name.</p><button class="btn" id="go">${code?'Join':'Start my crew'}</button><button class="btn text" id="ok">Not now</button>`);
 if(await tap(['go','ok'])==='ok'){if(id===session)leave();return}if(id!==session)return;
 sheet(`${whale()}<h1>One moment…</h1>`);let r;
 try{r=await rpc(code?'ws_join':'ws_create',code?{code,nick:S.name}:{nick:S.name})}catch(e){r={error:'net'}}
 if(r.member){C={member:r.member,secret:r.secret};board=null;crewState='';sentSig='';keepCrew();await sync(true)}
 if(id!==session)return;
 if(r.member){tab='friends';leave();scrollTo(0,0);if(code)toast('You’re in!');else invite();return}
 sheet(`${whale()}<h1>That didn’t work</h1><p>${{nocrew:'This invite doesn’t work any more. Ask your friend for a new one.',crewfull:'This crew is full. Twelve is the most it can hold.',full:'No more crews can be made right now. Try again tomorrow.'}[r.error]||'I couldn’t reach the internet. Check your connection and try again.'}</p><button class="btn" id="ok">Done</button>`);
 tap(['ok']).then(()=>id===session&&leave());
}
const invLink=()=>(hosted?location.origin+location.pathname+'#':'')+'CREW-'+board.code;
function invite(){
 if(!board)return;const id=enter(),msg=`Join my singing crew in Whalesong! Open this in Chrome: ${invLink()}`;pg(1);
 sheet(`${whale()}<h1>Invite a friend</h1><p>Send this only to people you know. Anyone with the link can join your crew.</p><div class="codebox">${esc(invLink())}</div><a class="btn" style="margin-top:14px" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">Send on WhatsApp</a><button class="btn soft" id="cp">Copy invite</button><button class="btn text" id="ok">Done</button>`);
 body.querySelector('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(msg);toast('Copied')}catch(e){toast('Press and hold the link to copy it')}};
 tap(['ok']).then(()=>id===session&&leave());
}
function manage(){
 if(!board)return;const id=enter(),others=board.crew.filter(m=>!m.me);let sure='';pg(1);
 sheet(`<h1>Crew settings</h1>${board.owner&&others.length?`<p>Removing someone also changes the invite link, so the old one stops working.</p>${others.map(m=>`<div class="row"><b>${esc(m.nick)}</b><i></i><button class="again" data-rm="${esc(m.id)}">Remove</button></div>`).join('')}`:''}<p style="margin-top:18px">Leaving deletes your scores from the scoreboard. They stay on this phone.</p><button class="btn soft" id="lv">Leave the crew</button><button class="btn text" id="ok">Done</button>`);
 const act=async(b,key,fn)=>{if(sure!==key){sure=key;b.textContent='Tap again';return}b.disabled=true;try{const r=await fn();if(r.error)throw 0}catch(e){b.disabled=false;b.textContent='Try again';toast('That didn’t work. Check your internet');return}if(id===session)leave();sync(true)};
 body.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>act(b,b.dataset.rm,()=>rpc('ws_remove',{member:C.member,secret:C.secret,target:b.dataset.rm})));
 body.querySelector('#lv').onclick=e=>act(e.target,'lv',async()=>{const r=await rpc('ws_leave',{member:C.member,secret:C.secret});if(!r.error){C=null;board=null;crewState='';keepCrew()}return r});
 tap(['ok']).then(()=>id===session&&leave());
}
function openInvite(t){const m=String(t).match(/CREW-([0-9a-f]{12})/i);if(!m){toast('That invite doesn’t look right');return}
 if(C){tab='friends';render();toast(board?.code===m[1].toLowerCase()?'You’re already in this crew':'Leave your crew first, in Crew settings');return}makeCrew(m[1].toLowerCase())}
document.addEventListener('click',e=>{const b=e.target.closest('[data-crew]');if(!b)return;const a=b.dataset.crew;
 if(a==='make')makeCrew();else if(a==='join')openInvite($('#inv').value);else if(a==='see')seeMember(b.dataset.id);else if(a==='invite')invite();else if(a==='manage')manage();else if(a==='again'){crewState='';paintCrew();sync(true)}});
/* send new scores whenever a lesson ends or a page is drawn, and refresh while the Friends page is open */
addEventListener('page-drawn',()=>sync());addEventListener('online',()=>sync(true));
addEventListener('hashchange',()=>{if(/CREW-/i.test(location.hash))fromLink()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
setInterval(()=>{if(!document.hidden&&tab==='friends'&&$('#play').hidden)sync(true)},30000);
function fromLink(){const h=location.hash;try{history.replaceState(null,'',location.pathname)}catch(e){}openInvite(h)}
