/* Install button, and offline copy of the app. Only runs on the real website. */
{
const ua=navigator.userAgent,android=/Android/.test(ua),ios=/iPhone|iPad/.test(ua),inApp=/; wv\)|FBAN|FBAV|Instagram/.test(ua),samsung=/SamsungBrowser/.test(ua);
const site=(location.protocol==='https:'||location.hostname==='localhost')&&!/claude|anthropic/.test(location.hostname);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const changed=()=>dispatchEvent(new Event('install-change'));
let ask=null,waited=false,done=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const chrome=`intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end`;

window.Install={card(where){
 if(!site||done||(where==='learn'&&get('whalesong.later')))return'';
 let how='';
 if(ask)how='<p>Humla gets her own icon, and practice works without internet.</p><button class="btn" data-install="ask">Install app</button>';
 else if(!waited)return'';
 else if(ios)how='<p>In Safari, tap the Share button, then “Add to Home Screen”.</p>';
 else if(android&&!inApp&&!samsung)how=`<p>Tap the ⋮ menu at the top right, then “Add to Home screen”, then “Install”. Can’t see it? Open the page in Chrome first.</p><a class="btn" href="${chrome}">Open in Chrome</a>`;
 else if(android)how=`<p>Installing works best from Chrome. Open the page there and the Install button will show up.</p><a class="btn" href="${chrome}">Open in Chrome</a>`;
 else return'';
 return`<div class="inst"><h2>Put Whalesong on your phone</h2>${how}${where==='learn'?'<button class="later" data-install="later">Not now</button>':''}</div>`;
}};

if(site){
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;changed()});
 addEventListener('appinstalled',()=>{ask=null;done=true;changed();dispatchEvent(new Event('install-done'))});
 setTimeout(()=>{waited=true;if(!ask)changed()},3500);
 document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-install]');if(!b)return;
  if(b.dataset.install==='later'){put('whalesong.later','1');changed();return}
  const p=ask;if(!p)return;ask=null;p.prompt();await p.userChoice;waited=true;changed();
 });
 navigator.serviceWorker?.register('sw.js').catch(()=>{});
}
}
