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
if(/CREW-/i.test(location.hash))fromLink();
window.__ws={yin,enc,dec};
