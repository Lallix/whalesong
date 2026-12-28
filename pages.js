/* ---------- pages ---------- */
let tab='learn';
const TABS=[['learn','Learn','sing'],['songs','Sing','mic'],['friends','Friends','friends'],['me','Me','me']];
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
 $('#app').innerHTML=({learn:vLearn,songs:vSongs,friends:vFriends,me:vMe})[tab]();
 dispatchEvent(new Event('page-drawn'));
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
 return`<div class="page"><div class="wrap"><div id="crewBox">${crewCard()}</div><h1>One-off challenge</h1><p>For a friend who isn’t in your crew. Send your best score. They play the same lesson in their own voice range and send theirs back.</p>
 ${sung.length?sung.map(l=>`<div class="row"><b>${l.t}</b><span>${S.best[l.id]}</span><button class="again" data-ch="${l.id}">Send</button></div>`).join(''):'<p><b>Finish a singing or breathing lesson first,</b> then you’ll have a score to send.</p>'}
 <h2>Got a code?</h2><p>Paste the whole message or just the code.</p><input id="codeIn" aria-label="Challenge code" placeholder="WS-…" autocomplete="off" autocapitalize="off"><button class="btn" data-act="code">Open challenge</button>
 <h2>Challenge scores</h2>${S.friends.length?S.friends.map((f,i)=>{const m=S.best[f.l]||0;return`<div class="row"><b>${esc(f.n)}<small>${byId(f.l).t}: ${!m?'your turn':m>f.s?'you’re ahead':m===f.s?'a tie':'they’re ahead'}</small></b><span>${m||'–'} : ${f.s}<small>you : them</small></span><button class="again" data-vs="${i}">Play</button></div>`}).join(''):'<p>Friends show up here once you open one of their codes.</p>'}</div></div>`;
}
const BADGES=[['First splash','Finish a lesson',()=>Object.values(S.best).some(v=>v>=35)],['Three-day swim','Practise 3 days in a row',()=>S.streak>=3],['Week at sea','Practise 7 days in a row',()=>S.streak>=7],['Bullseye','Score 95 or more in a song lesson',()=>LESSONS.some(l=>l.k==='sing'&&S.best[l.id]>=95)],['Reef explorer','Finish the shallows',()=>LESSONS.filter(l=>l.u===0).every(l=>passed(l.id))],['Ocean voice','Finish the open ocean',()=>LESSONS.filter(l=>l.u<4).every(l=>passed(l.id))],['Deep diver','Finish the deep',()=>LESSONS.every(l=>passed(l.id))],['Star collector','Earn 50 stars',()=>LESSONS.reduce((n,l)=>n+starsOf(S.best[l.id]||0),0)>=50]];
function week(){const m=(new Date().getDay()+6)%7;return'MTWTFSS'.split('').map((c,i)=>`<span class="${S.days.includes(day(i-m))?'on':''} ${i===m?'td':''}" ${i===m?'aria-label="Today"':''}>${c}</span>`).join('')}
function vMe(){
 return`<div class="page"><div class="wrap"><h1>${S.name?esc(S.name):'Me'}</h1><label for="nick">Nickname friends will see</label><input id="nick" maxlength="14" value="${esc(S.name)}" autocomplete="off">
 <h2>This week</h2><div class="week">${week()}</div>
 <h2>Stars by skill</h2>${SKILLS.map(k=>{const a=LESSONS.filter(l=>l.g===k),n=a.reduce((x,l)=>x+starsOf(S.best[l.id]||0),0);return`<div class="sk">${k}<i><i style="width:${n/a.length/3*100}%"></i></i><span>${n} of ${a.length*3}</span></div>`}).join('')}
 <h2>My voice range</h2><p>${S.lo?`<b>${nname(S.lo)} to ${nname(S.hi)}</b>. Every lesson is moved to fit.`:'Not set yet.'}</p><button class="btn" data-act="range">${S.lo?'Test it again':'Find my range'}</button>
 <h2>Badges</h2><div class="badges">${BADGES.map(([t,d,f])=>`<div class="${f()?'on':''}"><b>${t}</b>${d}</div>`).join('')}</div>
 ${Install.card('me')}
 <h2>Privacy</h2><p>Your singing is checked on this phone and isn’t uploaded. If you join a crew, the people in it see your nickname, scores, stars, pearls and streak, and nothing else. Leaving deletes them. A challenge code holds only your nickname, the lesson and your score.</p>
 <button class="btn text" data-act="reset">Clear all my progress</button></div></div>`;
}
